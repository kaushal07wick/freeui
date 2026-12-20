// Framer component supplied for FreeUI: https://framer.com/m/IOKnob-DT0M.js@eZsKjfnRtnN8np5uwoAx
import embeddedAsset0 from "./IOKnob.media.js";

// archive:https://framerusercontent.com/modules/NpQ9w1VzLHgLIIH5ffqM/eZsKjfnRtnN8np5uwoAx/v9FEUNAhY.js
import { jsx as _jsx3, jsxs as _jsxs3 } from "react/jsx-runtime";
import {
  addFonts,
  addPropertyControls as addPropertyControls3,
  ComponentViewportProvider,
  ControlType as ControlType6,
  cx,
  getFonts,
  SmartComponentScopedContainer,
  useActiveVariantCallback,
  useComponentViewport,
  useLocaleInfo,
  useVariantState,
  withCSSOriginal as withCSS3
} from "unframer";
import { LayoutGroup, motion as motion3, MotionConfigContext } from "unframer";
import * as React3 from "react";
import { useRef as useRef5 } from "react";

// archive:https://framerusercontent.com/modules/NRKVbMFYrBaqL0rx532t/o1XmI0MqgEIlgDIKXNDR/Audio.js
import { jsx as _jsx2, jsxs as _jsxs2, Fragment as _Fragment } from "react/jsx-runtime";
import { useRef as useRef4, useState as useState4, useEffect as useEffect7, useCallback as useCallback3 } from "react";
import { addPropertyControls as addPropertyControls2, ControlType as ControlType5, RenderTarget as RenderTarget4, withCSSOriginal as withCSS2 } from "unframer";
import { MotionValue as MotionValue2, motion as motion2, animate as animate3, useMotionValueEvent } from "unframer";

// archive:https://framerusercontent.com/modules/VTUDdizacRHpwbkOamr7/AykinQJbgwl92LvMGZwu/constants.js
import { ControlType } from "unframer";
var fontStack = `"Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"`;
var containerStyles = {
  position: "relative",
  width: "100%",
  height: "100%",
  display: "flex",
  justifyContent: "center",
  alignItems: "center"
};
var emptyStateStyle = {
  ...containerStyles,
  borderRadius: 6,
  background: "rgba(136, 85, 255, 0.3)",
  color: "#85F",
  border: "1px dashed #85F",
  flexDirection: "column"
};
var defaultEvents = {
  onClick: {
    type: ControlType.EventHandler
  },
  onMouseEnter: {
    type: ControlType.EventHandler
  },
  onMouseLeave: {
    type: ControlType.EventHandler
  }
};
var fontSizeOptions = {
  type: ControlType.Number,
  title: "Font Size",
  min: 2,
  max: 200,
  step: 1,
  displayStepper: true
};
var fontControls = {
  font: {
    type: ControlType.Boolean,
    title: "Font",
    defaultValue: false,
    disabledTitle: "Default",
    enabledTitle: "Custom"
  },
  fontFamily: {
    type: ControlType.String,
    title: "Family",
    placeholder: "Inter",
    hidden: ({ font }) => !font
  },
  fontWeight: {
    type: ControlType.Enum,
    title: "Weight",
    options: [
      100,
      200,
      300,
      400,
      500,
      600,
      700,
      800,
      900
    ],
    optionTitles: [
      "Thin",
      "Extra-light",
      "Light",
      "Regular",
      "Medium",
      "Semi-bold",
      "Bold",
      "Extra-bold",
      "Black"
    ],
    hidden: ({ font }) => !font
  }
};

// archive:https://framerusercontent.com/modules/D4TWeLfcxT6Tysr2BlYg/iZjmqdxVx1EOiM3k1FaW/useOnNavigationTargetChange.js
import { useIsInCurrentNavigationTarget } from "unframer";
import { useEffect } from "react";
function useOnEnter(onEnter, enabled) {
  return useOnSpecificTargetChange(true, onEnter, enabled);
}
function useOnExit(onExit, enabled) {
  return useOnSpecificTargetChange(false, onExit, enabled);
}
function useOnSpecificTargetChange(goal, callback, enabled = true) {
  const isInTarget = useIsInCurrentNavigationTarget();
  useEffect(() => {
    if (enabled && isInTarget === goal) callback();
  }, [
    isInTarget
  ]);
}

// archive:https://framerusercontent.com/modules/ExNgrA7EJTKUPpH6vIlN/eiOrSJ2Ab5M9jPCvVwUz/useConstant.js
import { useRef } from "react";
function useConstant(init) {
  const ref = useRef(null);
  if (ref.current === null) {
    ref.current = init();
  }
  return ref.current;
}

// archive:https://framerusercontent.com/modules/D2Lz5CmnNVPZFFiZXalt/QaCzPbriZBfXWZIIycFI/colorFromToken.js
import { Color } from "unframer";

// archive:https://framerusercontent.com/modules/3mKFSGQqKHV82uOV1eBc/5fbRLvOpxZC0JOXugvwm/isMotionValue.js
import { MotionValue } from "unframer";
var isMotionValue = (v) => v instanceof MotionValue;

// archive:https://framerusercontent.com/modules/xDiQsqBGXzmMsv7AlEVy/uhunpMiNsbXxzjlXsg1y/useUniqueClassName.js
import * as React from "react";

// archive:https://framerusercontent.com/modules/ETACN5BJyFTSo0VVDJfu/NHRqowOiXkF9UwOzczF7/variantUtils.js
import { ControlType as ControlType2 } from "unframer";

// archive:https://framerusercontent.com/modules/eMBrwoqQK7h6mEeGQUH8/GuplvPJVjmxpk9zqOTcb/isBrowser.js
import { useMemo } from "react";

// archive:https://framerusercontent.com/modules/v9AWX2URmiYsHf7GbctE/XxKAZ9KlhWqf5x1JMyyF/useOnChange.js
import { useEffect as useEffect3 } from "react";
function useOnChange(value, callback) {
  useEffect3(
    () => (
      // @ts-ignore this should be detected as a MV :shrug:
      isMotionValue(value) ? value.onChange(callback) : void 0
    )
  );
}

// archive:https://framerusercontent.com/modules/4zHZnO5JojN1PrIbu2jm/revv9QCWpkh8lPzi2jje/time.js
function secondsToMinutes(seconds) {
  const minutes = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return minutes + ":" + (s < 10 ? "0" : "") + s;
}

// archive:https://framerusercontent.com/modules/kNDwabfjDEb3vUxkQlZS/fSIr3AOAYbGlfSPgXpYu/useAutoMotionValue.js
import { useCallback, useEffect as useEffect4, useRef as useRef2 } from "react";
import { motionValue, animate, RenderTarget } from "unframer";
function useAutoMotionValue(inputValue, options) {
  var ref;
  const optionsRef = useRef2(options);
  const animation = useRef2();
  const didInitialMount = useRef2(false);
  const isOnCanvas = RenderTarget.current() === RenderTarget.canvas;
  const onChangeDeps = (options === null || options === void 0 ? void 0 : options.onChangeDeps) ? options.onChangeDeps : [];
  const onChange = useCallback(options === null || options === void 0 ? void 0 : options.onChange, [
    ...onChangeDeps
  ]);
  const transformer = useCallback(
    (value2) => ((ref = optionsRef.current) === null || ref === void 0 ? void 0 : ref.transform) ? optionsRef.current.transform(value2) : value2,
    []
  );
  const value = useConstant(
    () => isMotionValue(inputValue) ? inputValue : motionValue(transformer(inputValue))
  );
  useEffect4(() => {
    if (!isMotionValue(inputValue) && didInitialMount.current) {
      var ref1, ref2;
      const newValue = transformer(inputValue);
      (ref1 = animation.current) === null || ref1 === void 0 ? void 0 : ref1.stop();
      if (onChange) onChange(newValue, value);
      if (((ref2 = optionsRef.current) === null || ref2 === void 0 ? void 0 : ref2.animate) && !isOnCanvas) {
        var ref3;
        animation.current = animate(value, newValue, (ref3 = optionsRef.current) === null || ref3 === void 0 ? void 0 : ref3.transition);
      } else {
        value.set(newValue);
      }
    }
    didInitialMount.current = true;
  }, [
    inputValue,
    ...onChangeDeps
  ]);
  return value;
}

// archive:https://framerusercontent.com/modules/cuQH4dmpDnV8YK1mSgQX/KqRXqunFjE6ufhpc7ZRu/useFontControls.js
import { fontStore } from "unframer";
import { useEffect as useEffect5 } from "react";
var fontWeights = { 100: "Thin", 200: "Extra-light", 300: "Light", 400: "Regular", 500: "Medium", 600: "Semi-bold", 700: "Bold", 800: "Extra-bold", 900: "Black" };
function useFontControls(props) {
  const { fontFamily = "Inter", fontSize = 16, fontWeight = 400, font = false } = props;
  const fontWeightName = fontWeights[fontWeight];
  const customFontStack = `"${fontFamily} ${fontWeightName}", "${fontFamily}", ${fontStack}`;
  const fontFamilyStyle = fontFamily ? { fontSize, fontWeight, fontFamily: customFontStack } : { fontSize, fontWeight };
  const fetchCustomFonts = async () => {
    await fontStore.loadWebFontsFromSelectors([`CUSTOM;${fontFamily}`, `CUSTOM;${fontFamily} ${fontWeightName}`, `GF;${fontFamily}-${fontWeightName.toLowerCase()}`]).catch((e) => console.error(e));
  };
  useEffect5(() => {
    if (font) fetchCustomFonts();
  }, [font, fontFamily, fontWeight]);
  return fontFamilyStyle;
}

// archive:https://framerusercontent.com/modules/afBE9Yx1W6bY5q32qPxe/m3q7puE2tbo1S2C0s0CT/useRenderTarget.js
import { useMemo as useMemo2 } from "react";
import { RenderTarget as RenderTarget2 } from "unframer";

// archive:https://framerusercontent.com/modules/zGkoP8tPDCkoBzMdt5uq/0zFSjxIYliHxrQQnryFX/useControlledState.js
import * as React2 from "react";

// archive:https://framerusercontent.com/modules/5SM58HxZHxjjv7aLMOgQ/WXz9i6mVki0bBCrKdqB3/propUtils.js
import { useMemo as useMemo3 } from "react";
import { ControlType as ControlType3 } from "unframer";
function useRadius(props) {
  const { borderRadius, isMixedBorderRadius, topLeftRadius, topRightRadius, bottomRightRadius, bottomLeftRadius } = props;
  const radiusValue = useMemo3(
    () => isMixedBorderRadius ? `${topLeftRadius}px ${topRightRadius}px ${bottomRightRadius}px ${bottomLeftRadius}px` : `${borderRadius}px`,
    [
      borderRadius,
      isMixedBorderRadius,
      topLeftRadius,
      topRightRadius,
      bottomRightRadius,
      bottomLeftRadius
    ]
  );
  return radiusValue;
}
var borderRadiusControl = {
  borderRadius: {
    title: "Radius",
    type: ControlType3.FusedNumber,
    toggleKey: "isMixedBorderRadius",
    toggleTitles: [
      "Radius",
      "Radius per corner"
    ],
    valueKeys: [
      "topLeftRadius",
      "topRightRadius",
      "bottomRightRadius",
      "bottomLeftRadius"
    ],
    valueLabels: [
      "TL",
      "TR",
      "BR",
      "BL"
    ],
    min: 0
  }
};
function usePadding(props) {
  const { padding, paddingPerSide, paddingTop, paddingRight, paddingBottom, paddingLeft } = props;
  const paddingValue = useMemo3(
    () => paddingPerSide ? `${paddingTop}px ${paddingRight}px ${paddingBottom}px ${paddingLeft}px` : padding,
    [
      padding,
      paddingPerSide,
      paddingTop,
      paddingRight,
      paddingBottom,
      paddingLeft
    ]
  );
  return paddingValue;
}
var paddingControl = {
  padding: {
    type: ControlType3.FusedNumber,
    toggleKey: "paddingPerSide",
    toggleTitles: [
      "Padding",
      "Padding per side"
    ],
    valueKeys: [
      "paddingTop",
      "paddingRight",
      "paddingBottom",
      "paddingLeft"
    ],
    valueLabels: [
      "T",
      "R",
      "B",
      "L"
    ],
    min: 0,
    title: "Padding"
  }
};

// archive:https://framerusercontent.com/modules/AHY1z1xp5QsxaZBkEL9H/7Qvf2RhlgA8L1UHMchaV/Slider.js
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { addPropertyControls, ControlType as ControlType4, RenderTarget as RenderTarget3, withCSSOriginal as withCSS } from "unframer";
import { animate as animate2, transform, motion, useTransform } from "unframer";
import { useRef as useRef3, useState as useState3, useCallback as useCallback2 } from "react";

// archive:https://framerusercontent.com/modules/0tL3NK6Gdibfi84549mt/wxfj3uKBUiepHMkJD9XI/lodash.js
var FUNC_ERROR_TEXT = "Expected a function";
var nativeMax = Math.max;
var nativeMin = Math.min;
var NAN = 0 / 0;
var reTrim = /^\s+|\s+$/g;
var reIsBadHex = /^[-+]0x[0-9a-f]+$/i;
var reIsBinary = /^0b[01]+$/i;
var reIsOctal = /^0o[0-7]+$/i;
var freeParseInt = parseInt;
var now = function() {
  return Date.now();
};
function isObject(value) {
  var type = typeof value;
  return value != null && (type == "object" || type == "function");
}
function toNumber(value) {
  if (typeof value == "number") {
    return value;
  }
  if (typeof value == "symbol") {
    return NAN;
  }
  if (isObject(value)) {
    var other = typeof value.valueOf == "function" ? value.valueOf() : value;
    value = isObject(other) ? other + "" : other;
  }
  if (typeof value != "string") {
    return value === 0 ? value : +value;
  }
  value = value.replace(reTrim, "");
  var isBinary = reIsBinary.test(value);
  return isBinary || reIsOctal.test(value) ? freeParseInt(value.slice(2), isBinary ? 2 : 8) : reIsBadHex.test(value) ? NAN : +value;
}
function debounce(func, wait, options) {
  var lastArgs, lastThis, maxWait, result, timerId, lastCallTime, lastInvokeTime = 0, leading = false, maxing = false, trailing = true;
  if (typeof func != "function") {
    throw new TypeError(FUNC_ERROR_TEXT);
  }
  wait = toNumber(wait) || 0;
  if (isObject(options)) {
    leading = !!options.leading;
    maxing = "maxWait" in options;
    maxWait = maxing ? nativeMax(toNumber(options.maxWait) || 0, wait) : maxWait;
    trailing = "trailing" in options ? !!options.trailing : trailing;
  }
  function invokeFunc(time) {
    var args = lastArgs, thisArg = lastThis;
    lastArgs = lastThis = void 0;
    lastInvokeTime = time;
    result = func.apply(thisArg, args);
    return result;
  }
  function leadingEdge(time) {
    lastInvokeTime = time;
    timerId = setTimeout(timerExpired, wait);
    return leading ? invokeFunc(time) : result;
  }
  function remainingWait(time) {
    var timeSinceLastCall = time - lastCallTime, timeSinceLastInvoke = time - lastInvokeTime, timeWaiting = wait - timeSinceLastCall;
    return maxing ? nativeMin(timeWaiting, maxWait - timeSinceLastInvoke) : timeWaiting;
  }
  function shouldInvoke(time) {
    var timeSinceLastCall = time - lastCallTime, timeSinceLastInvoke = time - lastInvokeTime;
    return lastCallTime === void 0 || timeSinceLastCall >= wait || timeSinceLastCall < 0 || maxing && timeSinceLastInvoke >= maxWait;
  }
  function timerExpired() {
    var time = now();
    if (shouldInvoke(time)) {
      return trailingEdge(time);
    }
    timerId = setTimeout(timerExpired, remainingWait(time));
  }
  function trailingEdge(time) {
    timerId = void 0;
    if (trailing && lastArgs) {
      return invokeFunc(time);
    }
    lastArgs = lastThis = void 0;
    return result;
  }
  function cancel() {
    if (timerId !== void 0) {
      clearTimeout(timerId);
    }
    lastInvokeTime = 0;
    lastArgs = lastCallTime = lastThis = timerId = void 0;
  }
  function flush() {
    return timerId === void 0 ? result : trailingEdge(now());
  }
  function debounced() {
    var time = now(), isInvoking = shouldInvoke(time);
    lastArgs = arguments;
    lastThis = this;
    lastCallTime = time;
    if (isInvoking) {
      if (timerId === void 0) {
        return leadingEdge(lastCallTime);
      }
      if (maxing) {
        clearTimeout(timerId);
        timerId = setTimeout(timerExpired, wait);
        return invokeFunc(lastCallTime);
      }
    }
    if (timerId === void 0) {
      timerId = setTimeout(timerExpired, wait);
    }
    return result;
  }
  debounced.cancel = cancel;
  debounced.flush = flush;
  return debounced;
}
function throttle(func, wait, options) {
  var leading = true, trailing = true;
  if (typeof func != "function") {
    throw new TypeError(FUNC_ERROR_TEXT);
  }
  if (isObject(options)) {
    leading = "leading" in options ? !!options.leading : leading;
    trailing = "trailing" in options ? !!options.trailing : trailing;
  }
  return debounce(func, wait, {
    leading,
    maxWait: wait,
    trailing
  });
}

// archive:https://framerusercontent.com/modules/AHY1z1xp5QsxaZBkEL9H/7Qvf2RhlgA8L1UHMchaV/Slider.js
var KnobOptions;
(function(KnobOptions2) {
  KnobOptions2["Hide"] = "Hide";
  KnobOptions2["Hover"] = "Hover";
  KnobOptions2["Show"] = "Show";
})(KnobOptions || (KnobOptions = {}));
var Slider = withCSS(
  function Slider2(props) {
    const {
      value: valueProp,
      trackHeight,
      fillColor,
      focusColor,
      min,
      max,
      onChange,
      onChangeLive,
      onMax,
      onMin,
      trackColor,
      trackRadius,
      knobSize,
      knobColor,
      constrainKnob,
      shadow,
      shouldAnimateChange,
      transition,
      overdrag,
      knobSetting,
      style
    } = props;
    const [hovered, setHovered] = useState3(false);
    const [focused, setFocused] = useState3(false);
    const onCanvas = RenderTarget3.current() === RenderTarget3.canvas;
    const shouldAnimate = shouldAnimateChange && !onCanvas;
    const isConstrained = constrainKnob && knobSetting === KnobOptions.Show;
    const showKnob = knobSetting !== KnobOptions.Hide;
    const input = useRef3();
    const knobPadding = 8;
    const updateValue = useCallback2(
      (newVal, target) => {
        throttledInputUpdate(newVal);
        if (onChange) onChange(newVal);
        if (shouldAnimate) animate2(target, newVal, transition);
        else requestAnimationFrame(() => target.set(newVal));
      },
      [transition, shouldAnimate, onChange]
    );
    const value = useAutoMotionValue(valueProp, {
      onChange: updateValue,
      transform: (value2) => transform(value2, [0, 100], [min, max])
    });
    const knobX = useTransform(value, [min, max], ["0%", "100%"]);
    const normalizedValue = useTransform(value, [min, max], [0, 1]);
    const throttledInputUpdate = useCallback2(
      throttle((val) => {
        var ref;
        if ((ref = input.current) === null || ref === void 0 ? void 0 : ref.value)
          input.current.value = val;
      }, 100),
      [input]
    );
    useOnChange(value, (val) => {
      if (isMotionValue(valueProp)) throttledInputUpdate(val);
      if (onMax && val >= max) onMax();
      if (onMin && val <= min) onMin();
      if (onChangeLive) onChangeLive(val);
    });
    const handleInputChange = (e) => {
      updateValue(parseFloat(e.target.value), value);
    };
    const handleMouseDown = (e) => {
      if (parseFloat(e.target.value) !== 0) updateValue(parseFloat(e.target.value), value);
    };
    const handleMouseUp = () => {
    };
    const totalKnobWidth = showKnob ? knobSize + knobPadding : knobPadding;
    const totalHeight = Math.max(knobSize + knobPadding, trackHeight);
    return /* @__PURE__ */ _jsxs("div", {
      className: "framer-default-slider",
      onMouseEnter: () => setHovered(true),
      onMouseLeave: () => setHovered(false),
      style: {
        position: "relative",
        ...style,
        alignItems: "center",
        justifyContent: "flex-start",
        border: `0px solid ${focusColor}`,
        "--framer-default-slider-height": totalHeight,
        "--framer-default-slider-width": totalKnobWidth
      },
      children: [
        /* @__PURE__ */ _jsx("input", {
          ref: input,
          style: {
            flexShrink: 0,
            minHeight: totalHeight,
            opacity: 0,
            margin: 0,
            display: "flex",
            ...style,
            WebkitTapHighlightColor: "rgba(0, 0, 0, 0)",
            ...!isConstrained && {
              width: `calc(100% + ${totalKnobWidth}px)`,
              marginLeft: -totalKnobWidth / 2
            }
          },
          onFocus: () => setFocused(true),
          onBlur: () => setFocused(false),
          type: "range",
          min,
          max,
          defaultValue: -1,
          step: "any",
          onChange: handleInputChange,
          onMouseDown: handleMouseDown,
          onMouseUp: handleMouseUp
        }),
        /* @__PURE__ */ _jsx("div", {
          style: {
            background: trackColor,
            position: "absolute",
            top: `calc(50% - ${Math.ceil(trackHeight / 2)}px)`,
            borderRadius: trackRadius,
            display: "flex",
            height: trackHeight,
            width: "100%",
            transformOrigin: "left",
            pointerEvents: "none",
            overflow: "hidden"
          },
          children: /* @__PURE__ */ _jsx(motion.div, {
            style: {
              height: trackHeight,
              width: "100%",
              background: fillColor,
              scaleX: normalizedValue,
              position: "absolute",
              top: `calc(50% - ${Math.ceil(trackHeight / 2)}px)`,
              transformOrigin: "left",
              pointerEvents: "none"
            }
          })
        }),
        /* @__PURE__ */ _jsx(motion.div, {
          style: {
            x: knobX,
            position: "absolute",
            display: "flex",
            top: `calc(50% - ${Math.floor(knobSize / 2)}px)`,
            pointerEvents: "none",
            ...isConstrained ? { width: `calc(100% - ${knobSize}px`, left: 0 } : { width: `100%`, left: -knobSize / 2 }
          },
          children: /* @__PURE__ */ _jsx(motion.div, {
            initial: false,
            animate: {
              scale: hovered && knobSetting === KnobOptions.Hover || knobSetting === KnobOptions.Show ? 1 : 0
            },
            transition: { type: "spring", stiffness: 900, damping: 40 },
            style: {
              transformOrigin: "50% 50%",
              width: knobSize,
              height: knobSize,
              borderRadius: "50%",
              background: knobColor,
              pointerEvents: "none",
              boxShadow: `0px 1px 2px 0px ${shadow},
                                0px 2px 4px 0px ${shadow},
                                0px 4px 8px 0px ${shadow}`
            }
          })
        })
      ]
    });
  },
  [
    ".framer-default-slider input[type=range] {  width: 100%; height: 100%; background:transparent; margin: 0;}",
    ".framer-default-slider input[type=range]:focus { outline: none; }",
    ".framer-default-slider input[type=range]::-ms-track { width: 100%; cursor: pointer; background: transparent; border-color: transparent; color: transparent; }",
    ".framer-default-slider input[type=range]::-webkit-slider-thumb { height: var(--framer-default-slider-height, 0px); width: var(--framer-default-slider-width, 0px); border-radius: 0;  background: none; }",
    ".framer-default-slider input[type=range]::-moz-range-thumb { height: var(--framer-default-slider-height, 0px); width: var(--framer-default-slider-width, 0px); border-radius: 0;  background: none; }",
    ".framer-default-slider input[type=range]::-ms-thumb  { height: var(--framer-default-slider-height, 0px); width: var(--framer-default-slider-width, 0px); border-radius: 0;  background: none; }"
  ]
);
Slider.displayName = "Slider";
Slider.defaultProps = {
  height: 20,
  width: 200,
  trackHeight: 4,
  fillColor: "#09F",
  trackColor: "#DDD",
  knobColor: "#FFF",
  focusColor: "rgba(0, 153, 255,0)",
  shadow: "rgba(0,0,0,0.1)",
  knobSize: 20,
  overdrag: true,
  min: 0,
  max: 100,
  value: 50,
  trackRadius: 5,
  knobSetting: KnobOptions.Show,
  constrainKnob: false,
  transition: { type: "spring", delay: 0, stiffness: 750, damping: 50 },
  shouldAnimateChange: true
};
addPropertyControls(Slider, {
  fillColor: { title: "Tint", type: ControlType4.Color },
  trackColor: { title: "Track", type: ControlType4.Color },
  knobColor: { title: "Knob", type: ControlType4.Color },
  shadow: { type: ControlType4.Color, title: "Shadow" },
  // focusColor: {
  //     title: "Focus",
  //     type: ControlType.Color,
  // },
  shouldAnimateChange: {
    type: ControlType4.Boolean,
    title: "Changes",
    enabledTitle: "Animate",
    disabledTitle: "Instant"
  },
  transition: { type: ControlType4.Transition, defaultValue: Slider.defaultProps.transition },
  knobSetting: {
    type: ControlType4.Enum,
    displaySegmentedControl: true,
    title: "Knob",
    options: ["Hide", "Hover", "Show"]
  },
  constrainKnob: {
    type: ControlType4.Boolean,
    title: "Constrain",
    enabledTitle: "Yes",
    disabledTitle: "No",
    hidden: ({ knobSetting }) => knobSetting !== KnobOptions.Show
  },
  knobSize: {
    type: ControlType4.Number,
    title: "Knob",
    min: 10,
    max: 100,
    hidden: ({ knobSetting }) => knobSetting === KnobOptions.Hide
  },
  value: { type: ControlType4.Number, title: "Value", min: 0, max: 100, unit: "%" },
  trackHeight: { title: "Height", type: ControlType4.Number, min: 0 },
  min: { title: "Min", type: ControlType4.Number, displayStepper: true },
  trackRadius: {
    type: ControlType4.Number,
    displayStepper: true,
    min: 0,
    max: 200,
    title: "Radius"
  },
  max: { title: "Max", type: ControlType4.Number, displayStepper: true },
  onChange: { type: ControlType4.EventHandler },
  onMax: { type: ControlType4.EventHandler },
  onMin: { type: ControlType4.EventHandler }
});

// archive:https://framerusercontent.com/modules/NRKVbMFYrBaqL0rx532t/o1XmI0MqgEIlgDIKXNDR/Audio.js
var isMotionValue2 = (v) => v instanceof MotionValue2;
var SrcType;
(function(SrcType2) {
  SrcType2["Video"] = "Upload";
  SrcType2["Url"] = "URL";
})(SrcType || (SrcType = {}));
function PlayTime(props) {
  const { currentTime, startTime } = props;
  const [playTime, setPlayTime] = useState4("0:00");
  useEffect7(() => {
    setPlayTime(secondsToMinutes(startTime));
  }, [startTime]);
  useOnChange(currentTime, (latest) => {
    setPlayTime(secondsToMinutes(latest));
  });
  return /* @__PURE__ */ _jsx2(_Fragment, { children: playTime });
}
var checkIfPlaying = (player) => player.current && !player.current.paused && !player.current.ended && player.current.readyState > 2;
var Audio = withCSS2(
  function Audio2(props) {
    var _props_style;
    const {
      playing,
      background,
      progressColor,
      trackHeight,
      gap,
      trackColor,
      srcUrl,
      srcType,
      srcFile,
      loop,
      font,
      autoPlay,
      progress,
      volume,
      showTime,
      showTrack,
      playPauseCursor,
      showPlayPause,
      onTimeUpdate,
      onMetadata,
      onPlay,
      onPause,
      onEnd,
      pauseOnExit,
      onPlayGlobalPauseOption
    } = props;
    let iconCursor = "pointer";
    if (!!playPauseCursor) {
      iconCursor = playPauseCursor;
    } else if (props === null || props === void 0 ? void 0 : (_props_style = props.style) === null || _props_style === void 0 ? void 0 : _props_style.cursor) {
      iconCursor = props.style.cursor;
    }
    const [isPlaying, setIsPlaying] = useState4(false);
    const [duration, setDuration] = useState4(0);
    const player = useRef4();
    const playerInfo = useRef4({ ready: false, animation: null });
    const trackProgress = useAutoMotionValue(progress, {
      transform: (value) => value * 0.01,
      onChange: (newValue, value) => {
        if (player.current.duration) {
          player.current.currentTime = newValue * player.current.duration;
          handlePlayStateUpdate("motionHook");
        }
      }
    });
    const padding = usePadding(props);
    const borderRadius = useRadius(props);
    const { fontSize } = useFontControls(props);
    const shouldPlay = RenderTarget4.current() === RenderTarget4.preview;
    const shouldPausePlayers = onPlayGlobalPauseOption === "pause";
    const url = srcType === "URL" ? srcUrl : srcFile;
    const shouldAutoPlay = shouldPlay && playing;
    const handlePlayStateUpdate = useCallback3(
      (_) => {
        var _playerInfo_current_animation, _playerInfo_current;
        const currentDuration = player.current.duration;
        const currentTime = player.current.currentTime;
        (_playerInfo_current = playerInfo.current) === null || _playerInfo_current === void 0 ? void 0 : (_playerInfo_current_animation = _playerInfo_current.animation) === null || _playerInfo_current_animation === void 0 ? void 0 : _playerInfo_current_animation.stop();
        if (Math.abs(currentTime - trackProgress.get()) > 0.5) {
          trackProgress.set(currentTime);
        }
        if (!shouldPlay) return;
        const isNowPlaying = checkIfPlaying(player);
        if (isPlaying !== isNowPlaying) setIsPlaying(isNowPlaying);
        if (isNowPlaying && shouldPlay) {
          playerInfo.current.animation = animate3(trackProgress, currentDuration, {
            type: "tween",
            ease: "linear",
            duration: currentDuration - currentTime
          });
        }
      },
      [shouldPlay, isPlaying]
    );
    const pauseAllAudioPlayers = () => {
      const audioPlayerElements = document.querySelectorAll(".framer-audio");
      audioPlayerElements.forEach((el) => {
        el.pause();
      });
    };
    const playAudio = () => {
      if (shouldPlay) player.current.play().catch((e) => {
      });
    };
    const pauseAudio = () => {
      var _playerInfo_current_animation, _playerInfo_current;
      player.current.pause();
      (_playerInfo_current = playerInfo.current) === null || _playerInfo_current === void 0 ? void 0 : (_playerInfo_current_animation = _playerInfo_current.animation) === null || _playerInfo_current_animation === void 0 ? void 0 : _playerInfo_current_animation.stop();
    };
    const handleMetadata = () => {
      if (onMetadata) onMetadata({ duration: player.current.duration });
      setDuration(player.current.duration);
    };
    const initProgress = () => {
      if (!isMotionValue2(progress)) {
        player.current.currentTime = progress * 0.01 * player.current.duration;
      }
    };
    const handleReady = () => {
      if (!playerInfo.current.ready) {
        if (shouldAutoPlay) playAudio();
        playerInfo.current.ready = true;
        initProgress();
      }
    };
    const handleSeek = (val) => {
      if (player.current.currentTime) {
        player.current.currentTime = val;
        handlePlayStateUpdate("handleSeek");
      }
    };
    const handleEnd = () => {
      if (onEnd) onEnd();
    };
    const handlePlayClick = () => {
      if (shouldPausePlayers) pauseAllAudioPlayers();
      playAudio();
    };
    useEffect7(() => {
      if (shouldPlay) {
        if (playing === true) playAudio();
        else pauseAudio();
      } else {
        if (playing === true) setIsPlaying(true);
        else setIsPlaying(false);
      }
    }, [playing]);
    useEffect7(() => {
      var _player_current;
      if ((_player_current = player.current) === null || _player_current === void 0 ? void 0 : _player_current.duration)
        setDuration(player.current.duration);
    }, []);
    useEffect7(() => {
      if (playerInfo.current.ready && isPlaying && onPlay) onPlay();
      else if (playerInfo.current.ready && onPause) onPause();
    }, [isPlaying]);
    useEffect7(() => {
      player.current.volume = volume / 100;
    }, [volume]);
    useEffect7(() => {
      playerInfo.current.ready = false;
    }, [srcFile, srcType, srcUrl]);
    useOnEnter(() => {
      if (shouldAutoPlay) playAudio();
    });
    useOnExit(() => {
      if (pauseOnExit) player.current.pause();
    });
    useMotionValueEvent(trackProgress, "change", (val) => {
      var _player_current;
      const progressPercent = ((_player_current = player.current) === null || _player_current === void 0 ? void 0 : _player_current.duration) ? val / player.current.duration * 100 : null;
      if (onTimeUpdate) {
        onTimeUpdate(val, progressPercent, secondsToMinutes(val));
      }
    });
    const iconStyles = {
      marginRight: showTime || showTrack ? gap : 0,
      flexShrink: 0,
      cursor: iconCursor
    };
    return /* @__PURE__ */ _jsxs2("div", {
      style: {
        ...containerStyles,
        position: "relative",
        overflow: "hidden",
        background,
        padding,
        borderRadius
      },
      children: [
        /* @__PURE__ */ _jsx2("audio", {
          src: url,
          loop,
          className: "framer-audio",
          ref: player,
          preload: "metadata",
          autoPlay: shouldAutoPlay,
          onLoadedMetadata: handleMetadata,
          onCanPlayThrough: handleReady,
          // Listen to all events for status changes
          onPlaying: () => handlePlayStateUpdate("playingEvent"),
          onPlay: () => handlePlayStateUpdate("playEvent"),
          onSeeked: () => handlePlayStateUpdate("seekEvent"),
          onPause: () => handlePlayStateUpdate("pauseEvent"),
          onEnded: () => handleEnd()
        }),
        showPlayPause && /* @__PURE__ */ _jsx2(_Fragment, {
          children: isPlaying ? /* @__PURE__ */ _jsx2(PauseIcon, {
            width: 16,
            whileTap: { scale: 0.9 },
            onClick: () => pauseAudio(),
            style: iconStyles,
            "aria-label": "pause audio"
          }) : /* @__PURE__ */ _jsx2(PlayIcon, {
            width: 16,
            whileTap: { scale: 0.9 },
            onClick: handlePlayClick,
            style: iconStyles,
            "aria-label": "play audio"
          })
        }),
        showTime && /* @__PURE__ */ _jsxs2("p", {
          style: {
            userSelect: "none",
            color: "#333",
            fontWeight: 500,
            letterSpacing: -0.25,
            margin: 0,
            flexShrink: 0,
            fontFamily: fontStack,
            fontVariantNumeric: "tabular-nums",
            marginRight: showTrack ? gap : 0,
            ...font
          },
          children: [
            /* @__PURE__ */ _jsx2(PlayTime, {
              startTime: duration * (isMotionValue2(progress) ? progress.get() : progress * 0.01),
              currentTime: trackProgress
            }),
            /* @__PURE__ */ _jsx2("span", { style: { padding: "0 2px" }, children: "/" }),
            duration > 0 ? secondsToMinutes(duration) : "1:34"
          ]
        }),
        showTrack && /* @__PURE__ */ _jsx2(Slider, {
          style: { width: "100%" },
          value: trackProgress,
          fillColor: progressColor,
          knobSetting: "Hover",
          shadow: `rgba(0,0,0,0)`,
          knobSize: 10,
          knobColor: progressColor,
          onChange: handleSeek,
          shouldAnimateChange: false,
          min: 0,
          max: duration,
          trackColor
        })
      ]
    });
  },
  [".framer-audio-icon { outline: none; }", ".framer-audio-icons:focus-visible { outline: auto; }"]
);
Audio.defaultProps = {
  background: "#EBEBEB",
  trackColor: "#FFFFFF",
  font: { fontSize: 12 },
  progressColor: "#333333",
  srcUrl: "https://assets.mixkit.co/music/preview/mixkit-tech-house-vibes-130.mp3",
  srcType: "URL",
  pauseOnExit: true,
  borderRadius: 8,
  padding: 15,
  progress: 0,
  volume: 25,
  loop: false,
  playing: true,
  autoPlay: true,
  showTime: true,
  showTrack: true,
  showPlayPause: true,
  onPlayGlobalPauseOption: "continue",
  trackHeight: 4,
  gap: 15,
  height: 50,
  width: 240
};
addPropertyControls2(Audio, {
  srcType: {
    type: ControlType5.Enum,
    displaySegmentedControl: true,
    title: "Source",
    options: ["URL", "Upload"]
  },
  srcUrl: {
    type: ControlType5.String,
    title: " ",
    placeholder: ".../example.mp4",
    hidden(props) {
      return props.srcType === "Upload";
    }
  },
  srcFile: {
    type: ControlType5.File,
    title: " ",
    allowedFileTypes: ["mp4", "mp3", "wav", "m4a"],
    hidden(props) {
      return props.srcType === "URL";
    }
  },
  playing: {
    title: "Playing",
    type: ControlType5.Boolean,
    enabledTitle: "Yes",
    disabledTitle: "No"
  },
  loop: { title: "Loop", type: ControlType5.Boolean, enabledTitle: "Yes", disabledTitle: "No" },
  // autoPlay: {
  //     type: ControlType.Boolean,
  //     title: "Autoplay",
  //     enabledTitle: "Yes",
  //     disabledTitle: "No",
  // },
  progress: { title: "Progress", type: ControlType5.Number, max: 100, min: 0, unit: "%" },
  volume: { type: ControlType5.Number, max: 100, min: 0, unit: "%" },
  progressColor: {
    title: "Progress",
    type: ControlType5.Color,
    defaultValue: Audio.defaultProps.progressColor
  },
  trackColor: {
    title: "Track",
    type: ControlType5.Color,
    defaultValue: Audio.defaultProps.trackColor
  },
  background: {
    title: "Player",
    type: ControlType5.Color,
    defaultValue: Audio.defaultProps.background
  },
  font: {
    title: "Font",
    // @ts-ignore – Internal
    type: ControlType5.Font,
    displayFontSize: true
  },
  ...paddingControl,
  ...borderRadiusControl,
  gap: { type: ControlType5.Number, min: 0, max: 100, displayStepper: true },
  showPlayPause: {
    type: ControlType5.Boolean,
    title: "Play/Pause",
    enabledTitle: "Show",
    disabledTitle: "Hide"
  },
  showTrack: {
    type: ControlType5.Boolean,
    title: "Track",
    enabledTitle: "Show",
    disabledTitle: "Hide"
  },
  showTime: {
    type: ControlType5.Boolean,
    title: "Time",
    enabledTitle: "Show",
    disabledTitle: "Hide"
  },
  pauseOnExit: {
    type: ControlType5.Boolean,
    title: "On Leave",
    enabledTitle: "Pause",
    disabledTitle: "Continue"
  },
  onPlayGlobalPauseOption: {
    type: ControlType5.Enum,
    title: "On Play",
    options: ["continue", "pause"],
    optionTitles: ["Continue All", "Pause All"]
  },
  onPlay: { type: ControlType5.EventHandler },
  onPause: { type: ControlType5.EventHandler },
  onEnd: { type: ControlType5.EventHandler },
  onTimeUpdate: { type: ControlType5.EventHandler }
});
function PlayIcon(props) {
  return /* @__PURE__ */ _jsx2(motion2.svg, {
    ...props,
    className: "framer-audio-icon",
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 16 16",
    children: /* @__PURE__ */ _jsx2("path", {
      d: "M 5.379 1.292 C 4.968 1.033 4.449 1.017 4.023 1.251 C 3.598 1.486 3.334 1.933 3.333 2.419 L 3.333 13.581 C 3.334 14.067 3.598 14.514 4.023 14.749 C 4.449 14.983 4.968 14.967 5.379 14.708 L 14.215 9.127 C 14.602 8.883 14.836 8.457 14.836 8 C 14.836 7.543 14.602 7.117 14.215 6.873 Z",
      fill: "#333"
    })
  });
}
function PauseIcon(props) {
  return /* @__PURE__ */ _jsxs2(motion2.svg, {
    ...props,
    className: "framer-audio-icon",
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 16 16",
    children: [
      /* @__PURE__ */ _jsx2("path", {
        d: "M 3 3 C 3 2.448 3.448 2 4 2 L 6 2 C 6.552 2 7 2.448 7 3 L 7 13 C 7 13.552 6.552 14 6 14 L 4 14 C 3.448 14 3 13.552 3 13 Z",
        fill: "#343434"
      }),
      /* @__PURE__ */ _jsx2("path", {
        d: "M 9 3 C 9 2.448 9.448 2 10 2 L 12 2 C 12.552 2 13 2.448 13 3 L 13 13 C 13 13.552 12.552 14 12 14 L 10 14 C 9.448 14 9 13.552 9 13 Z",
        fill: "#343434"
      })
    ]
  });
}

// archive:https://framerusercontent.com/modules/NpQ9w1VzLHgLIIH5ffqM/eZsKjfnRtnN8np5uwoAx/v9FEUNAhY.js
var AudioFonts = getFonts(Audio);
var cycleOrder = ["SCjCMx6Ja", "Ghi8D34ws", "cZjpUo5Y6"];
var serializationHash = "framer-FjWTN";
var variantClassNames = {
  cZjpUo5Y6: "framer-v-qvju00",
  Ghi8D34ws: "framer-v-jioq91",
  SCjCMx6Ja: "framer-v-11ih3cx"
};
function addPropertyOverrides(overrides, ...variants) {
  const nextOverrides = {};
  variants?.forEach((variant) => variant && Object.assign(nextOverrides, overrides[variant]));
  return nextOverrides;
}
var transition1 = { damping: 60, delay: 0, mass: 1, stiffness: 500, type: "spring" };
var transformTemplate1 = (_, t) => `translate(-50%, -50%) ${t}`;
var Transition = ({ value, children }) => {
  const config = React3.useContext(MotionConfigContext);
  const transition = value ?? config.transition;
  const contextValue = React3.useMemo(
    () => ({ ...config, transition }),
    [JSON.stringify(transition)]
  );
  return /* @__PURE__ */ _jsx3(MotionConfigContext.Provider, {
    value: contextValue,
    children
  });
};
var Variants = motion3.create(React3.Fragment);
var humanReadableVariantMap = { "Off (Return)": "cZjpUo5Y6", Off: "SCjCMx6Ja", On: "Ghi8D34ws" };
var getProps = ({ height, id, tap, width, ...props }) => {
  return {
    ...props,
    AJMhh8oGJ: tap ?? props.AJMhh8oGJ,
    variant: humanReadableVariantMap[props.variant] ?? props.variant ?? "SCjCMx6Ja"
  };
};
var createLayoutDependency = (props, variants) => {
  if (props.layoutDependency) return variants.join("-") + props.layoutDependency;
  return variants.join("-");
};
var Component = /* @__PURE__ */ React3.forwardRef(function(props, ref) {
  const fallbackRef = useRef5(null);
  const refBinding = ref ?? fallbackRef;
  const defaultLayoutId = React3.useId();
  const { activeLocale, setLocale } = useLocaleInfo();
  const componentViewport = useComponentViewport();
  const { style, className, layoutId, variant, AJMhh8oGJ, switchLabel, onToggle, ...restProps } = getProps(props);
  const {
    baseVariant,
    classNames,
    clearLoadingGesture,
    gestureHandlers,
    gestureVariant,
    isLoading,
    setGestureState,
    setVariant,
    variants
  } = useVariantState({
    cycleOrder,
    defaultVariant: "SCjCMx6Ja",
    ref: refBinding,
    variant,
    variantClassNames
  });
  const layoutDependency = createLayoutDependency(props, variants);
  const { activeVariantCallback, delay } = useActiveVariantCallback(baseVariant);
  const onTap1tlx1qs = activeVariantCallback(async (...args) => {
    if (AJMhh8oGJ) {
      const res = await AJMhh8oGJ(...args);
      if (res === false) return false;
    }
    setVariant("Ghi8D34ws");
    onToggle?.(true);
  });
  const onTap1ewjsfs = activeVariantCallback(async (...args) => {
    if (AJMhh8oGJ) {
      const res = await AJMhh8oGJ(...args);
      if (res === false) return false;
    }
    setVariant("cZjpUo5Y6");
    onToggle?.(false);
  });
  const sharedStyleClassNames = [];
  const scopingClassNames = cx(serializationHash, ...sharedStyleClassNames);
  const isDisplayed = () => {
    if (baseVariant === "Ghi8D34ws") return true;
    return false;
  };
  const isDisplayed1 = () => {
    if (baseVariant === "cZjpUo5Y6") return true;
    return false;
  };
  return /* @__PURE__ */ _jsx3(LayoutGroup, {
    id: layoutId ?? defaultLayoutId,
    children: /* @__PURE__ */ _jsx3(Variants, {
      animate: variants,
      initial: false,
      children: /* @__PURE__ */ _jsx3(Transition, {
        value: transition1,
        children: /* @__PURE__ */ _jsxs3(motion3.div, {
          ...restProps,
          ...gestureHandlers,
          className: cx(scopingClassNames, "framer-11ih3cx", className, classNames),
          "data-framer-name": "Off",
          layoutDependency,
          layoutId: "SCjCMx6Ja",
          ref: refBinding,
          style: { ...style },
          ...addPropertyOverrides(
            {
              cZjpUo5Y6: { "data-framer-name": "Off (Return)" },
              Ghi8D34ws: { "data-framer-name": "On" }
            },
            baseVariant,
            gestureVariant
          ),
          children: [
            /* @__PURE__ */ _jsxs3(motion3.div, {
              className: "framer-6wsnyb",
              "data-framer-name": "Toggle",
              layoutDependency,
              layoutId: "aqbnxkIFX",
              children: [
                /* @__PURE__ */ _jsx3(motion3.div, {
                  className: "framer-uwveg7",
                  "data-framer-name": "BG",
                  layoutDependency,
                  layoutId: "X2zY3AL99",
                  style: {
                    backgroundColor: "var(--token-81323d00-8780-4057-870e-fcb582bd2d57, rgb(227, 227, 227))",
                    borderBottomLeftRadius: 500,
                    borderBottomRightRadius: 500,
                    borderTopLeftRadius: 500,
                    borderTopRightRadius: 500,
                    boxShadow: "inset 0px 1px 2px 0px rgba(0, 0, 0, 0.25)"
                  },
                  variants: {
                    Ghi8D34ws: {
                      backgroundColor: "var(--token-20fd24e8-9cda-405f-928b-b4dacb2b56b1, rgb(255, 97, 26))"
                    }
                  },
                  children: /* @__PURE__ */ _jsxs3(motion3.div, {
                    className: "framer-48w4a5",
                    layoutDependency,
                    layoutId: "Jno8y_e5m",
                    children: [
                      /* @__PURE__ */ _jsx3(motion3.div, {
                        className: "framer-16h5wxb",
                        "data-framer-name": "l",
                        layoutDependency,
                        layoutId: "jaZ1z8qLA",
                        style: { backgroundColor: "rgb(255, 255, 255)" }
                      }),
                      /* @__PURE__ */ _jsx3(motion3.div, {
                        className: "framer-c6y71r",
                        "data-border": true,
                        "data-framer-name": "O",
                        layoutDependency,
                        layoutId: "KWCc4Kpzx",
                        style: {
                          "--border-bottom-width": "3px",
                          "--border-color": "rgb(250, 250, 250)",
                          "--border-left-width": "3px",
                          "--border-right-width": "3px",
                          "--border-style": "solid",
                          "--border-top-width": "3px",
                          borderBottomLeftRadius: 500,
                          borderBottomRightRadius: 500,
                          borderTopLeftRadius: 500,
                          borderTopRightRadius: 500
                        }
                      })
                    ]
                  })
                }),
                /* @__PURE__ */ _jsxs3(motion3.div, {
                  className: "framer-1pualwx",
                  "data-framer-name": "Knob",
                  layoutDependency,
                  layoutId: "AzCKO2YTB",
                  children: [
                    /* @__PURE__ */ _jsx3(motion3.div, {
                      className: "framer-1bhps69",
                      "data-framer-name": "stroke",
                      layoutDependency,
                      layoutId: "KpJMBEMKL",
                      style: {
                        background: "linear-gradient(180deg, rgb(255, 255, 255) 0%, rgb(209, 209, 209) 100%)",
                        borderBottomLeftRadius: 500,
                        borderBottomRightRadius: 500,
                        borderTopLeftRadius: 500,
                        borderTopRightRadius: 500,
                        boxShadow: "0px 0.8243573314583045px 1.1541002640416262px -0.625px rgba(0, 0, 0, 0.26), 0px 2.107655556210375px 2.950717778694525px -1.25px rgba(0, 0, 0, 0.25), 0px 4.225385750432906px 5.915540050606069px -1.875px rgba(0, 0, 0, 0.24), 0px 8.0098665613521px 11.21381318589294px -2.5px rgba(0, 0, 0, 0.22), 0px 15.921221646778575px 22.289710305490004px -3.125px rgba(0, 0, 0, 0.18), 0px 35px 49px -3.75px rgba(0, 0, 0, 0.09)"
                      }
                    }),
                    /* @__PURE__ */ _jsx3(motion3.div, {
                      className: "framer-13b2g7o",
                      "data-framer-name": "Knob",
                      layoutDependency,
                      layoutId: "Nbk6zYP7F",
                      style: {
                        background: "linear-gradient(180deg, rgb(242, 242, 242) 0%, rgb(232, 232, 232) 100%)",
                        borderBottomLeftRadius: 500,
                        borderBottomRightRadius: 500,
                        borderTopLeftRadius: 500,
                        borderTopRightRadius: 500
                      },
                      transformTemplate: transformTemplate1
                    })
                  ]
                })
              ]
            }),
            /* @__PURE__ */ _jsx3(motion3.div, {
              className: "framer-w7ghp9",
              "data-framer-name": "interaction",
              role: "switch",
              onKeyDown: event => { if (event.key === " ") event.preventDefault(); },
              onKeyUp: event => { if (event.key === " ") (baseVariant === "Ghi8D34ws" ? onTap1ewjsfs : onTap1tlx1qs)(event); },
              "aria-label": switchLabel ?? "Power",
              "aria-checked": baseVariant === "Ghi8D34ws",
              "data-highlight": true,
              layoutDependency,
              layoutId: "vaBD8Idpy",
              onTap: onTap1tlx1qs,
              ...addPropertyOverrides(
                { Ghi8D34ws: { onTap: onTap1ewjsfs } },
                baseVariant,
                gestureVariant
              )
            }),
            isDisplayed() && /* @__PURE__ */ _jsx3(ComponentViewportProvider, {
              children: /* @__PURE__ */ _jsx3(SmartComponentScopedContainer, {
                className: "framer-16muxqt-container",
                "data-framer-name": "1",
                isAuthoredByUser: true,
                isModuleExternal: true,
                layoutDependency,
                layoutId: "E5HvUIgVv-container",
                name: "1",
                nodeId: "E5HvUIgVv",
                rendersWithMotion: true,
                scopeId: "v9FEUNAhY",
                style: { opacity: 0 },
                children: /* @__PURE__ */ _jsx3(Audio, {
                  background: "rgb(235, 235, 235)",
                  borderRadius: 8,
                  bottomLeftRadius: 8,
                  bottomRightRadius: 8,
                  font: {},
                  gap: 15,
                  height: "100%",
                  id: "E5HvUIgVv",
                  isMixedBorderRadius: false,
                  layoutId: "E5HvUIgVv",
                  loop: false,
                  name: "1",
                  onPlayGlobalPauseOption: "continue",
                  padding: 15,
                  paddingBottom: 15,
                  paddingLeft: 15,
                  paddingPerSide: false,
                  paddingRight: 15,
                  paddingTop: 15,
                  pauseOnExit: true,
                  playing: true,
                  progress: 0,
                  progressColor: "rgb(51, 51, 51)",
                  showPlayPause: false,
                  showTime: false,
                  showTrack: false,
                  srcFile: embeddedAsset0,
                  srcType: "Upload",
                  srcUrl: "https://assets.mixkit.co/music/preview/mixkit-tech-house-vibes-130.mp3",
                  style: { height: "100%", width: "100%" },
                  topLeftRadius: 8,
                  topRightRadius: 8,
                  trackColor: "rgb(255, 255, 255)",
                  volume: 29,
                  width: "100%"
                })
              })
            }),
            isDisplayed1() && /* @__PURE__ */ _jsx3(ComponentViewportProvider, {
              children: /* @__PURE__ */ _jsx3(SmartComponentScopedContainer, {
                className: "framer-1b89l4u-container",
                "data-framer-name": "2",
                isAuthoredByUser: true,
                isModuleExternal: true,
                layoutDependency,
                layoutId: "NXqtwQyJ8-container",
                name: "2",
                nodeId: "NXqtwQyJ8",
                rendersWithMotion: true,
                scopeId: "v9FEUNAhY",
                style: { opacity: 0 },
                children: /* @__PURE__ */ _jsx3(Audio, {
                  background: "rgb(235, 235, 235)",
                  borderRadius: 8,
                  bottomLeftRadius: 8,
                  bottomRightRadius: 8,
                  font: {},
                  gap: 15,
                  height: "100%",
                  id: "NXqtwQyJ8",
                  isMixedBorderRadius: false,
                  layoutId: "NXqtwQyJ8",
                  loop: false,
                  name: "2",
                  onPlayGlobalPauseOption: "continue",
                  padding: 15,
                  paddingBottom: 15,
                  paddingLeft: 15,
                  paddingPerSide: false,
                  paddingRight: 15,
                  paddingTop: 15,
                  pauseOnExit: true,
                  playing: true,
                  progress: 0,
                  progressColor: "rgb(51, 51, 51)",
                  showPlayPause: false,
                  showTime: false,
                  showTrack: false,
                  srcFile: embeddedAsset0,
                  srcType: "Upload",
                  srcUrl: "https://assets.mixkit.co/music/preview/mixkit-tech-house-vibes-130.mp3",
                  style: { height: "100%", width: "100%" },
                  topLeftRadius: 8,
                  topRightRadius: 8,
                  trackColor: "rgb(255, 255, 255)",
                  volume: 29,
                  width: "100%"
                })
              })
            })
          ]
        })
      })
    })
  });
});
var css = [
  "@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }",
  ".framer-FjWTN.framer-v0r7vw, .framer-FjWTN .framer-v0r7vw { display: block; }",
  ".framer-FjWTN.framer-11ih3cx { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 40px; justify-content: center; overflow: visible; padding: 0px; position: relative; width: min-content; }",
  ".framer-FjWTN .framer-6wsnyb { flex: none; height: 40px; overflow: visible; position: relative; width: 79px; }",
  ".framer-FjWTN .framer-uwveg7 { bottom: 0px; flex: none; left: 0px; overflow: hidden; position: absolute; right: 0px; top: 0px; will-change: var(--framer-will-change-override, transform); }",
  ".framer-FjWTN .framer-48w4a5 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: 16px; justify-content: space-between; left: calc(36.708860759493696% - 76px / 2); overflow: visible; padding: 0px; position: absolute; top: calc(50.00000000000002% - 16px / 2); width: 76px; }",
  ".framer-FjWTN .framer-16h5wxb { flex: none; height: 16px; overflow: visible; position: relative; width: 2px; }",
  ".framer-FjWTN .framer-c6y71r { aspect-ratio: 1 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 16px); overflow: visible; position: relative; width: 16px; }",
  ".framer-FjWTN .framer-1pualwx { flex: none; height: 34px; overflow: visible; position: absolute; right: 42px; top: calc(50.00000000000002% - 34px / 2); width: 34px; }",
  ".framer-FjWTN .framer-1bhps69 { aspect-ratio: 1 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 34px); left: 0px; overflow: visible; position: absolute; right: 0px; top: 0px; }",
  ".framer-FjWTN .framer-13b2g7o { aspect-ratio: 1 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 32px); left: 50%; overflow: visible; position: absolute; top: 50%; width: 32px; }",
  ".framer-FjWTN .framer-w7ghp9 { bottom: -23px; cursor: pointer; flex: none; left: -30px; overflow: hidden; position: absolute; right: -30px; top: -22px; z-index: 1; }",
  ".framer-FjWTN .framer-16muxqt-container, .framer-FjWTN .framer-1b89l4u-container { flex: none; height: 31px; left: calc(46.835443037974706% - 33px / 2); position: absolute; top: calc(50.00000000000002% - 31px / 2); width: 33px; z-index: -1; }",
  ".framer-FjWTN.framer-v-jioq91 .framer-48w4a5 { left: calc(73.41772151898736% - 76px / 2); }",
  ".framer-FjWTN.framer-v-jioq91 .framer-1pualwx { right: 3px; }",
  '.framer-FjWTN[data-border="true"]::after, .framer-FjWTN [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; pointer-events: none; }'
];
var Framerv9FEUNAhY = withCSS3(Component, css, "framer-FjWTN");
var v9FEUNAhY_default = Framerv9FEUNAhY;
Framerv9FEUNAhY.displayName = "IOKnob";
Framerv9FEUNAhY.defaultProps = { height: 40, width: 79 };
addPropertyControls3(Framerv9FEUNAhY, {
  variant: {
    options: ["SCjCMx6Ja", "Ghi8D34ws", "cZjpUo5Y6"],
    optionTitles: ["Off", "On", "Off (Return)"],
    title: "Variant",
    type: ControlType6.Enum
  },
  AJMhh8oGJ: { title: "Tap", type: ControlType6.EventHandler }
});
addFonts(Framerv9FEUNAhY, [{ explicitInter: true, fonts: [] }, ...AudioFonts], {
  supportsExplicitInterCodegen: true
});
var __FramerMetadata__ = {
  exports: {
    Props: { type: "tsType", annotations: { framerContractVersion: "1" } },
    default: {
      type: "reactComponent",
      name: "Framerv9FEUNAhY",
      slots: [],
      annotations: {
        framerCanvasComponentVariantDetails: '{"propertyName":"variant","data":{"default":{"layout":["auto","fixed"]},"Ghi8D34ws":{"layout":["auto","fixed"]},"cZjpUo5Y6":{"layout":["auto","fixed"]}}}',
        framerImmutableVariables: "true",
        framerColorSyntax: "true",
        framerDisplayContentsDiv: "false",
        framerIntrinsicWidth: "79",
        framerVariables: '{"AJMhh8oGJ":"tap"}',
        framerAutoSizeImages: "true",
        framerContractVersion: "1",
        framerIntrinsicHeight: "40",
        framerComponentViewportWidth: "true"
      }
    },
    __FramerMetadata__: { type: "variable" }
  }
};
import { MotionConfig as UserMotionConfig } from "unframer";
import { jsx as renderElement } from "react/jsx-runtime";
function FreeUIOriginal(props) {
  return renderElement(UserMotionConfig, { reducedMotion: "user", children: renderElement(v9FEUNAhY_default, props) });
}

export {
  __FramerMetadata__,
  FreeUIOriginal as default
};
