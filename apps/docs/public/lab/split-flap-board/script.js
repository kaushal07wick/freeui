(() => {
  const ROWS = 6
  const COLUMNS = 22
  const WHEEL = " ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.,:;!?+-/&'()@#=%*"
  const TURN_MS = 100

  function layout(message) {
    const text = message.normalize('NFKD').toUpperCase()
      .replace(/[\u0300-\u036f]/g, '').replace(/\r\n?/g, '\n')
      .replace(/[‘’]/g, "'").replace(/[–—]/g, '-')
    const lines = []
    for (const paragraph of text.split('\n')) {
      let line = ''
      for (let word of paragraph.trim().split(/\s+/).filter(Boolean)) {
        word = Array.from(word, letter => WHEEL.includes(letter) ? letter : '?').join('')
        if (line && line.length + word.length + 1 > COLUMNS) {
          lines.push(line)
          line = ''
        }
        while (word.length > COLUMNS) {
          lines.push(word.slice(0, COLUMNS))
          word = word.slice(COLUMNS)
        }
        line += (line ? ' ' : '') + word
      }
      lines.push(line)
      if (lines.length >= ROWS) break
    }
    const visible = lines.slice(0, ROWS)
    const centered = Array(ROWS).fill('')
    const top = Math.floor((ROWS - visible.length) / 2)
    visible.forEach((line, index) => { centered[top + index] = line })
    return {
      label: visible.join('\n').trim(),
      glyphs: centered.map(line => (' '.repeat(Math.floor((COLUMNS - line.length) / 2)) + line).padEnd(COLUMNS)).join(''),
    }
  }

  function makeLeaf(side, moving = false) {
    const leaf = document.createElement('span')
    leaf.className = 'sf-leaf sf-' + side + (moving ? ' sf-turn-' + side : '')
    return leaf
  }

  function makeCell() {
    const node = document.createElement('span')
    node.className = 'sf-cell'
    const top = makeLeaf('top')
    const bottom = makeLeaf('bottom')
    const upperFlap = makeLeaf('top', true)
    const lowerFlap = makeLeaf('bottom', true)
    node.append(top, bottom, upperFlap, lowerFlap)
    return { node, top, bottom, upperFlap, lowerFlap, glyph: ' ' }
  }

  function rest(cell, glyph) {
    cell.glyph = glyph
    cell.top.dataset.glyph = glyph
    cell.bottom.dataset.glyph = glyph
    cell.node.classList.remove('sf-turning')
  }

  function startTurn(cell, next) {
    cell.upperFlap.dataset.glyph = cell.glyph
    cell.lowerFlap.dataset.glyph = next
    cell.top.dataset.glyph = next
    cell.node.classList.add('sf-turning')
  }

  class SplitFlapBoard extends HTMLElement {
    static observedAttributes = ['message']
    #cells = []
    #work = []
    #raf = 0
    #target = ''
    #view
    #onscreen = true
    #motion = window.matchMedia('(prefers-reduced-motion: reduce)')

    get message() { return this.getAttribute('message') ?? '' }
    set message(value) { this.setAttribute('message', String(value ?? '')) }
    setMessage(text) { this.message = text }

    connectedCallback() {
      if (!this.#cells.length) {
        this.setAttribute('role', 'img')
        const frame = document.createElement('div')
        frame.className = 'sf-case'
        frame.setAttribute('aria-hidden', 'true')
        for (let row = 0; row < ROWS; row++) {
          const strip = document.createElement('div')
          strip.className = 'sf-row'
          for (let column = 0; column < COLUMNS; column++) {
            const cell = makeCell()
            this.#cells.push(cell)
            strip.append(cell.node)
          }
          frame.append(strip)
        }
        this.append(frame)
      }
      this.#motion.addEventListener('change', this.#onVisibility)
      document.addEventListener('visibilitychange', this.#onVisibility)
      this.#onscreen = true
      this.#view = new IntersectionObserver(([entry]) => {
        this.#onscreen = entry.isIntersecting
        if (!this.#onscreen && this.#work.length) this.#finish()
      })
      this.#view.observe(this)
      this.#update()
    }

    disconnectedCallback() {
      cancelAnimationFrame(this.#raf)
      this.#raf = 0
      this.#work = []
      this.#view?.disconnect()
      this.#motion.removeEventListener('change', this.#onVisibility)
      document.removeEventListener('visibilitychange', this.#onVisibility)
    }

    attributeChangedCallback(_, previous, next) {
      if (previous !== next && this.isConnected && this.#cells.length) this.#update()
    }

    #onVisibility = () => {
      if (this.#work.length && (document.hidden || this.#motion.matches)) this.#finish()
    }

    #update() {
      const { label, glyphs } = layout(this.message)
      this.setAttribute('aria-label', label || 'Empty split-flap board')
      cancelAnimationFrame(this.#raf)
      this.#raf = 0
      for (const turn of this.#work) {
        if (turn.inFlight) rest(turn.cell, turn.next)
      }
      this.#work = []
      this.#target = glyphs
      if (!this.#onscreen || document.hidden || this.#motion.matches) {
        this.#finish()
        return
      }
      const now = performance.now()
      this.#cells.forEach((cell, index) => {
        const target = glyphs[index]
        if (cell.glyph === target) return
        const column = index % COLUMNS
        const row = Math.floor(index / COLUMNS)
        const distance = (WHEEL.indexOf(target) - WHEEL.indexOf(cell.glyph) + WHEEL.length) % WHEEL.length
        this.#work.push({
          cell, target, next: cell.glyph, inFlight: false,
          turns: Math.min(distance, 3 + (column + row) % 3),
          due: now + column * 9 + row * 15,
        })
      })
      this.setAttribute('aria-busy', String(this.#work.length > 0))
      if (this.#work.length) this.#raf = requestAnimationFrame(this.#tick)
      else this.#finish()
    }

    #tick = now => {
      this.#raf = 0
      this.#work = this.#work.filter(turn => {
        if (now < turn.due) return true
        if (turn.inFlight) {
          rest(turn.cell, turn.next)
          turn.inFlight = false
          turn.due = now + 24
          return turn.turns > 0
        }
        turn.turns--
        turn.next = turn.turns === 0 ? turn.target : WHEEL[(WHEEL.indexOf(turn.cell.glyph) + 1) % WHEEL.length]
        startTurn(turn.cell, turn.next)
        turn.inFlight = true
        turn.due = now + TURN_MS
        return true
      })
      if (this.#work.length) this.#raf = requestAnimationFrame(this.#tick)
      else this.#finish()
    }

    #finish() {
      cancelAnimationFrame(this.#raf)
      this.#raf = 0
      this.#work = []
      this.#cells.forEach((cell, index) => rest(cell, this.#target[index]))
      this.setAttribute('aria-busy', 'false')
      this.dispatchEvent(new Event('splitflapsettle'))
    }
  }

  if (!customElements.get('split-flap-board')) customElements.define('split-flap-board', SplitFlapBoard)

  const examples = ['OSMOGREP\nSYSTEMS ONLINE', 'BUILD. BREAK. FIX.\n\nALL CHECKS PASSED', 'TONIGHT AT 20:30\n\nMEET ON THE ROOFTOP']
  for (const form of document.querySelectorAll('.flap-demo .composer')) {
    const board = form.closest('.studio')?.querySelector('split-flap-board')
    if (!board) continue
    const message = form.elements.message
    let index = 0
    form.addEventListener('submit', event => {
      event.preventDefault()
      board.setMessage(message.value)
    })
    form.querySelector('.flap-example')?.addEventListener('click', () => {
      index = (index + 1) % examples.length
      message.value = examples[index]
      board.setMessage(message.value)
    })
  }
})()
