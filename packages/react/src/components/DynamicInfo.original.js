// Framer component supplied for FreeUI: https://framer.com/m/Dynamic-Info-JmvR.js@WKgPoJPIgbHfueQ8bTZQ
import embeddedAsset0 from "./DynamicInfo.media.js";
// archive:https://framerusercontent.com/modules/rTU2Mo4WvAVrPhnCTIsy/WKgPoJPIgbHfueQ8bTZQ/CEvcHmoNy.js
import { jsx as _jsx10, jsxs as _jsxs3 } from "react/jsx-runtime";
import {
  addFonts as addFonts4,
  addPropertyControls as addPropertyControls10,
  ComponentViewportProvider as ComponentViewportProvider2,
  ControlType as ControlType10,
  cx as cx9,
  getFonts as getFonts2,
  getLoadingLazyAtYPosition,
  getPropertyControls,
  Image,
  RichText as RichText2,
  SmartComponentScopedContainer as SmartComponentScopedContainer2,
  useActiveVariantCallback as useActiveVariantCallback2,
  useComponentViewport as useComponentViewport4,
  useLocaleInfo as useLocaleInfo4,
  useVariantState as useVariantState4,
  withCSSOriginal as withCSS9
} from "unframer";
import { LayoutGroup as LayoutGroup4, motion as motion9, MotionConfigContext as MotionConfigContext4 } from "unframer";
import * as React9 from "react";
import { useRef as useRef5 } from "react";

// archive:https://framerusercontent.com/modules/HYcHVPAbe8jLEeU7c4mp/QiycTxX7vdblEOi3o00G/Time.js
import { jsx as _jsx } from "react/jsx-runtime";
import { addPropertyControls, ControlType, RenderTarget, useLocaleCode } from "unframer";
import { startTransition, useCallback, useEffect, useRef, useState } from "react";
var fontStack = `"Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"`;
function formatTimeOrDate(outputType, { showYear, showMonth, showWeekday, showMinutes, showSeconds }, timeFormat, monthFormat, localCode) {
  const date = /* @__PURE__ */ new Date();
  const onlyYearIsShown = !showWeekday && !showMonth && showYear;
  switch (outputType) {
    case "date":
      return new Intl.DateTimeFormat(localCode, {
        weekday: showWeekday ? "long" : void 0,
        day: onlyYearIsShown ? void 0 : "numeric",
        month: showMonth ? monthFormat : void 0,
        year: showYear ? "numeric" : void 0
      }).format(date);
    case "time":
      return new Intl.DateTimeFormat(localCode, {
        hour: "numeric",
        minute: showMinutes ? "numeric" : void 0,
        second: showSeconds && showMinutes ? "numeric" : void 0,
        hour12: timeFormat === "12h"
      }).format(date);
    default:
      return new Intl.DateTimeFormat(localCode).format(date);
  }
}
var defaultProps = {
  height: 20,
  width: 140,
  outputType: "time",
  color: "#999",
  timeFormat: "24h",
  showYear: true,
  showMonth: true,
  showWeekday: true,
  showMinutes: true,
  showSeconds: true,
  monthFormat: "long",
  alignment: "center"
};
function Time(props) {
  const mergedProps = { ...defaultProps, ...props };
  const {
    outputType,
    timeFormat,
    showYear,
    showMonth,
    showWeekday,
    // showHours,
    showMinutes,
    showSeconds,
    monthFormat,
    color,
    font,
    tabularFont
  } = mergedProps;
  const localCode = useLocaleCode();
  const getTextContent = useCallback(
    () => formatTimeOrDate(
      outputType,
      {
        showYear,
        showMonth,
        showWeekday,
        // showHours,
        showMinutes,
        showSeconds
      },
      timeFormat,
      monthFormat,
      localCode
    ),
    [
      localCode,
      monthFormat,
      outputType,
      showMinutes,
      showMonth,
      showSeconds,
      showWeekday,
      showYear,
      timeFormat
    ]
  );
  const timeoutRef = useRef();
  const updateCountdown = useCallback(
    (node) => {
      if (node === null) {
        clearTimeout(timeoutRef.current);
        return;
      }
      let prev;
      const tick = () => {
        const date = /* @__PURE__ */ new Date();
        const next = (/* @__PURE__ */ new Date()).setSeconds(date.getSeconds() + 1, 0) - +date;
        timeoutRef.current = setTimeout(tick, next);
        const textContent = getTextContent();
        if (prev !== textContent) {
          node.textContent = textContent;
          prev = textContent;
        }
      };
      tick();
    },
    [getTextContent]
  );
  const [visible, setIsVisible] = useState(false);
  const isCanvas = RenderTarget.current() === RenderTarget.canvas;
  useEffect(() => {
    startTransition(() => setIsVisible(true));
    if (isCanvas) return;
  }, [isCanvas]);
  return /* @__PURE__ */ _jsx("p", {
    suppressHydrationWarning: true,
    style: {
      margin: 0,
      padding: 0,
      color,
      fontFamily: fontStack,
      fontWeight: 500,
      fontSize: 16,
      lineHeight: 1,
      visibility: visible ? "visible" : "hidden",
      ...font,
      fontVariantNumeric: tabularFont ? "tabular-nums" : "normal",
      whiteSpace: "nowrap"
    },
    ref: isCanvas ? void 0 : updateCountdown,
    children: getTextContent()
  });
}
Time.displayName = "Time & Date";
addPropertyControls(Time, {
  outputType: {
    title: "Type",
    type: ControlType.Enum,
    displaySegmentedControl: true,
    options: ["date", "time"],
    optionTitles: ["Date", "Time"],
    defaultValue: defaultProps.outputType
  },
  showWeekday: {
    title: "Day",
    type: ControlType.Boolean,
    enabledTitle: "Show",
    disabledTitle: "Hide",
    defaultValue: defaultProps.showWeekday,
    hidden: (props) => props.outputType !== "date"
  },
  showMonth: {
    title: "Month",
    type: ControlType.Boolean,
    enabledTitle: "Show",
    disabledTitle: "Hide",
    defaultValue: defaultProps.showMonth,
    hidden: (props) => props.outputType !== "date"
  },
  monthFormat: {
    title: "Format",
    type: ControlType.Enum,
    options: ["short", "long", "numeric"],
    optionTitles: ["Short", "Long", "Numeric"],
    defaultValue: defaultProps.monthFormat,
    hidden: (props) => props.outputType !== "date" || !props.showMonth
  },
  showYear: {
    title: "Year",
    type: ControlType.Boolean,
    enabledTitle: "Show",
    disabledTitle: "Hide",
    defaultValue: defaultProps.showYear,
    hidden: (props) => props.outputType !== "date"
  },
  timeFormat: {
    title: "Format",
    type: ControlType.Enum,
    options: ["12h", "24h"],
    optionTitles: ["12h", "24h"],
    displaySegmentedControl: true,
    defaultValue: defaultProps.timeFormat,
    hidden: (props) => props.outputType !== "time"
  },
  // showHours: {
  //     title: "Hours",
  //     type: ControlType.Boolean,
  //     enabledTitle: "Show",
  //     disabledTitle: "Hide",
  //     defaultValue: defaultProps.showHours,
  //     hidden: (props) => props.outputType !== "time",
  // },
  showMinutes: {
    title: "Minutes",
    type: ControlType.Boolean,
    enabledTitle: "Show",
    disabledTitle: "Hide",
    defaultValue: defaultProps.showMinutes,
    hidden: (props) => props.outputType !== "time"
  },
  showSeconds: {
    title: "Seconds",
    type: ControlType.Boolean,
    enabledTitle: "Show",
    disabledTitle: "Hide",
    defaultValue: defaultProps.showSeconds,
    hidden: (props) => props.outputType !== "time" || !props.showMinutes
  },
  font: { type: ControlType.Font, controls: "extended" },
  tabularFont: { title: "Tabular", type: ControlType.Boolean, defaultValue: true },
  color: { type: ControlType.Color, defaultValue: defaultProps.color }
});

// archive:https://framerusercontent.com/modules/JNI0unvKLnSNOjYgWQPe/cFK4x7HnGbxoZXkZNw5W/hNcHJzSkR.js
import { jsx as _jsx2 } from "react/jsx-runtime";
import { addPropertyControls as addPropertyControls2, ControlType as ControlType2, cx, motion, useSVGTemplate, withCSSOriginal as withCSS } from "unframer";
import * as React from "react";
import { forwardRef as forwardRef2 } from "react";
var mask = "var(--framer-icon-mask)";
var Base = /* @__PURE__ */ forwardRef2(function(props, ref) {
  return /* @__PURE__ */ _jsx2("svg", { ...props, ref, children: props.children });
});
var MotionSVG = motion.create(Base);
var SVG = /* @__PURE__ */ forwardRef2((props, ref) => {
  const { animated, layoutId, children, ...rest } = props;
  return animated ? /* @__PURE__ */ _jsx2(MotionSVG, { ...rest, layoutId, ref, children }) : /* @__PURE__ */ _jsx2("svg", { ...rest, ref, children });
});
var svg = '<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 0.75 18 C 0.336 18 0 17.664 0 17.25 L 0 0.75 C 0 0.336 0.336 0 0.75 0 L 17.25 0 C 17.664 0 18 0.336 18 0.75 L 18 17.25 C 18 17.664 17.664 18 17.25 18 Z" fill-opacity="var(--1m6trwb, 0)" fill="var(--21h8s6, rgb(0, 0, 0))" height="18px" id="ubm8tT7Gs" transform="translate(3 3)" width="18px"/><path d="M 0.75 18 C 0.336 18 0 17.664 0 17.25 L 0 0.75 C 0 0.336 0.336 0 0.75 0 L 17.25 0 C 17.664 0 18 0.336 18 0.75 L 18 17.25 C 18 17.664 17.664 18 17.25 18 Z" fill="transparent" height="18px" id="uLIbokj1X" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(3 3)" width="18px"/><path d="M 0 0 L 0 6" fill="transparent" height="6px" id="wcL4Xtw6S" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(11.25 10.5)" width="1px"/><path d="M 0 0 L 0 6" fill="transparent" height="6px" id="haFqKG9T6" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(8.25 10.5)" width="1px"/><path d="M 0 2.625 C 0 1.175 1.175 0 2.625 0 C 4.075 0 5.25 1.175 5.25 2.625 L 5.25 6" fill="transparent" height="6px" id="ldXP7NTX2" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(11.25 10.5)" width="5.25px"/><path d="M 0 1.125 C 0 0.504 0.504 0 1.125 0 C 1.746 0 2.25 0.504 2.25 1.125 C 2.25 1.746 1.746 2.25 1.125 2.25 C 0.504 2.25 0 1.746 0 1.125 Z" fill="var(--21h8s6, rgb(0, 0, 0))" height="2.25px" id="M86o3vn0T" transform="translate(7.125 6.75)" width="2.25px"/></svg>';
var getProps = ({ alpha, color, height, id, width, width1, ...props }) => {
  return {
    ...props,
    ezTt3ayMo: color ?? props.ezTt3ayMo ?? "rgb(0, 0, 0)",
    lschgej4H: width1 ?? props.lschgej4H ?? 1.5,
    qxTvv_EBh: alpha ?? props.qxTvv_EBh
  };
};
var Component = /* @__PURE__ */ React.forwardRef(function(props, ref) {
  const { style, className, layoutId, variant, ezTt3ayMo, lschgej4H, qxTvv_EBh, ...restProps } = getProps(props);
  const href = useSVGTemplate("4033599021", svg);
  return /* @__PURE__ */ _jsx2(SVG, {
    ...restProps,
    className: cx("framer-qVh2c", className),
    layoutId,
    ref,
    role: "presentation",
    style: { "--1m6trwb": qxTvv_EBh, "--21h8s6": ezTt3ayMo, "--pgex8v": lschgej4H, ...style },
    viewBox: "0 0 24 24",
    children: /* @__PURE__ */ _jsx2("use", { href })
  });
});
var css = [
  `.framer-qVh2c { -webkit-mask: ${mask}; aspect-ratio: 1; display: block; mask: ${mask}; width: 24px; }`
];
var Icon = withCSS(Component, css, "framer-qVh2c");
Icon.displayName = "Linkedin Logo";
var hNcHJzSkR_default = Icon;
addPropertyControls2(Icon, {
  ezTt3ayMo: {
    defaultValue: "rgb(0, 0, 0)",
    hidden: false,
    title: "Color",
    type: ControlType2.Color
  },
  lschgej4H: {
    defaultValue: 1.5,
    displayStepper: true,
    hidden: false,
    max: 6,
    min: 0,
    step: 0.5,
    title: "Width",
    type: ControlType2.Number
  },
  qxTvv_EBh: {
    defaultValue: 0,
    displayStepper: true,
    hidden: false,
    max: 1,
    min: 0,
    step: 0.1,
    title: "Alpha",
    type: ControlType2.Number
  }
});

// archive:https://framerusercontent.com/modules/KSvtBOJuMnaS19KCHdOk/nXQ6bONSGX4DWxA6b3Qy/QAgTWZoLn.js
import { jsx as _jsx3 } from "react/jsx-runtime";
import { addPropertyControls as addPropertyControls3, ControlType as ControlType3, cx as cx2, motion as motion2, useSVGTemplate as useSVGTemplate2, withCSSOriginal as withCSS2 } from "unframer";
import * as React2 from "react";
import { forwardRef as forwardRef4 } from "react";
var mask2 = "var(--framer-icon-mask)";
var Base2 = /* @__PURE__ */ forwardRef4(function(props, ref) {
  return /* @__PURE__ */ _jsx3("svg", { ...props, ref, children: props.children });
});
var MotionSVG2 = motion2.create(Base2);
var SVG2 = /* @__PURE__ */ forwardRef4((props, ref) => {
  const { animated, layoutId, children, ...rest } = props;
  return animated ? /* @__PURE__ */ _jsx3(MotionSVG2, { ...rest, layoutId, ref, children }) : /* @__PURE__ */ _jsx3("svg", { ...rest, ref, children });
});
var svg2 = '<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 0 6 L 0 12 L 6.75 18.75 L 6.75 12 L 13.5 12 L 0 0 L 13.5 0 L 13.5 6 Z" fill-opacity="var(--1m6trwb, 0)" fill="var(--21h8s6, rgb(0, 0, 0))" height="18.75px" id="WSyo6DWb7" transform="translate(5.25 3.75)" width="13.5px"/><path d="M 0 6 L 0 12 L 6.75 18.75 L 6.75 12 L 13.5 12 L 0 0 L 13.5 0 L 13.5 6 Z" fill="transparent" height="18.75px" id="s0FMeaMKY" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(5.25 3.75)" width="13.5px"/></svg>';
var getProps2 = ({ alpha, color, height, id, width, width1, ...props }) => {
  return {
    ...props,
    ezTt3ayMo: color ?? props.ezTt3ayMo ?? "rgb(0, 0, 0)",
    lschgej4H: width1 ?? props.lschgej4H ?? 1.5,
    qxTvv_EBh: alpha ?? props.qxTvv_EBh
  };
};
var Component2 = /* @__PURE__ */ React2.forwardRef(function(props, ref) {
  const { style, className, layoutId, variant, ezTt3ayMo, lschgej4H, qxTvv_EBh, ...restProps } = getProps2(props);
  const href = useSVGTemplate2("1403532491", svg2);
  return /* @__PURE__ */ _jsx3(SVG2, {
    ...restProps,
    className: cx2("framer-QYJ03", className),
    layoutId,
    ref,
    role: "presentation",
    style: { "--1m6trwb": qxTvv_EBh, "--21h8s6": ezTt3ayMo, "--pgex8v": lschgej4H, ...style },
    viewBox: "0 0 24 24",
    children: /* @__PURE__ */ _jsx3("use", { href })
  });
});
var css2 = [
  `.framer-QYJ03 { -webkit-mask: ${mask2}; aspect-ratio: 1; display: block; mask: ${mask2}; width: 24px; }`
];
var Icon2 = withCSS2(Component2, css2, "framer-QYJ03");
Icon2.displayName = "Framer Logo";
var QAgTWZoLn_default = Icon2;
addPropertyControls3(Icon2, {
  ezTt3ayMo: {
    defaultValue: "rgb(0, 0, 0)",
    hidden: false,
    title: "Color",
    type: ControlType3.Color
  },
  lschgej4H: {
    defaultValue: 1.5,
    displayStepper: true,
    hidden: false,
    max: 6,
    min: 0,
    step: 0.5,
    title: "Width",
    type: ControlType3.Number
  },
  qxTvv_EBh: {
    defaultValue: 0,
    displayStepper: true,
    hidden: false,
    max: 1,
    min: 0,
    step: 0.1,
    title: "Alpha",
    type: ControlType3.Number
  }
});

// archive:https://framerusercontent.com/modules/oMiuMYAdxzz5yk7pBqrm/j2eV5wGWikO42mvtQ2hM/Xx_sbLkzD.js
import { jsx as _jsx4 } from "react/jsx-runtime";
import { addPropertyControls as addPropertyControls4, ControlType as ControlType4, cx as cx3, motion as motion3, useSVGTemplate as useSVGTemplate3, withCSSOriginal as withCSS3 } from "unframer";
import * as React3 from "react";
import { forwardRef as forwardRef6 } from "react";
var mask3 = "var(--framer-icon-mask)";
var Base3 = /* @__PURE__ */ forwardRef6(function(props, ref) {
  return /* @__PURE__ */ _jsx4("svg", { ...props, ref, children: props.children });
});
var MotionSVG3 = motion3.create(Base3);
var SVG3 = /* @__PURE__ */ forwardRef6((props, ref) => {
  const { animated, layoutId, children, ...rest } = props;
  return animated ? /* @__PURE__ */ _jsx4(MotionSVG3, { ...rest, layoutId, ref, children }) : /* @__PURE__ */ _jsx4("svg", { ...rest, ref, children });
});
var svg3 = '<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 0 0 L 4.5 0 L 15 16.5 L 10.5 16.5 Z" fill-opacity="var(--1m6trwb, 0)" fill="var(--21h8s6, rgb(0, 0, 0))" height="16.5px" id="wBdJ15Yu6" transform="translate(4.5 3.75)" width="15px"/><path d="M 0 0 L 4.5 0 L 15 16.5 L 10.5 16.5 Z" fill="transparent" height="16.5px" id="El8uvQLqv" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(4.5 3.75)" width="15px"/><path d="M 6.176 0 L 0 6.794" fill="transparent" height="6.7940624999999955px" id="AHSzdg78i" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(4.5 13.456)" width="6.176249999999996px"/><path d="M 6.176 0 L 0 6.794" fill="transparent" height="6.794062499999999px" id="h4GjUNYzh" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(13.324 3.75)" width="6.176249999999996px"/></svg>';
var getProps3 = ({ alpha, color, height, id, width, width1, ...props }) => {
  return {
    ...props,
    ezTt3ayMo: color ?? props.ezTt3ayMo ?? "rgb(0, 0, 0)",
    lschgej4H: width1 ?? props.lschgej4H ?? 1.5,
    qxTvv_EBh: alpha ?? props.qxTvv_EBh
  };
};
var Component3 = /* @__PURE__ */ React3.forwardRef(function(props, ref) {
  const { style, className, layoutId, variant, ezTt3ayMo, lschgej4H, qxTvv_EBh, ...restProps } = getProps3(props);
  const href = useSVGTemplate3("1688045918", svg3);
  return /* @__PURE__ */ _jsx4(SVG3, {
    ...restProps,
    className: cx3("framer-QMsyA", className),
    layoutId,
    ref,
    role: "presentation",
    style: { "--1m6trwb": qxTvv_EBh, "--21h8s6": ezTt3ayMo, "--pgex8v": lschgej4H, ...style },
    viewBox: "0 0 24 24",
    children: /* @__PURE__ */ _jsx4("use", { href })
  });
});
var css3 = [
  `.framer-QMsyA { -webkit-mask: ${mask3}; aspect-ratio: 1; display: block; mask: ${mask3}; width: 24px; }`
];
var Icon3 = withCSS3(Component3, css3, "framer-QMsyA");
Icon3.displayName = "X Logo";
var Xx_sbLkzD_default = Icon3;
addPropertyControls4(Icon3, {
  ezTt3ayMo: {
    defaultValue: "rgb(0, 0, 0)",
    hidden: false,
    title: "Color",
    type: ControlType4.Color
  },
  lschgej4H: {
    defaultValue: 1.5,
    displayStepper: true,
    hidden: false,
    max: 6,
    min: 0,
    step: 0.5,
    title: "Width",
    type: ControlType4.Number
  },
  qxTvv_EBh: {
    defaultValue: 0,
    displayStepper: true,
    hidden: false,
    max: 1,
    min: 0,
    step: 0.1,
    title: "Alpha",
    type: ControlType4.Number
  }
});

// archive:https://framerusercontent.com/modules/sFwNivXVM95fw5mikVrx/9XVl4XAH6axGPXfRPPcI/mPx1B_W4m.js
import { jsx as _jsx5 } from "react/jsx-runtime";
import { addPropertyControls as addPropertyControls5, ControlType as ControlType5, cx as cx4, motion as motion4, useSVGTemplate as useSVGTemplate4, withCSSOriginal as withCSS4 } from "unframer";
import * as React4 from "react";
import { forwardRef as forwardRef8 } from "react";
var mask4 = "var(--framer-icon-mask)";
var Base4 = /* @__PURE__ */ forwardRef8(function(props, ref) {
  return /* @__PURE__ */ _jsx5("svg", { ...props, ref, children: props.children });
});
var MotionSVG4 = motion4.create(Base4);
var SVG4 = /* @__PURE__ */ forwardRef8((props, ref) => {
  const { animated, layoutId, children, ...rest } = props;
  return animated ? /* @__PURE__ */ _jsx5(MotionSVG4, { ...rest, layoutId, ref, children }) : /* @__PURE__ */ _jsx5("svg", { ...rest, ref, children });
});
var svg4 = '<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 0 6.75 L 0 3 C 0 1.343 1.343 0 3 0 L 3 0 C 4.657 0 6 1.343 6 3 L 6 6.75 Z" fill-opacity="var(--1m6trwb, 0)" fill="var(--21h8s6, rgb(0, 0, 0))" height="6.75px" id="y6ODVUHOT" transform="translate(9.75 15)" width="6px"/><path d="M 5.234 2.25 C 4.338 0.848 2.789 0 1.125 0 C 0.387 1.275 0.267 2.816 0.798 4.191 C 0.285 4.946 0.007 5.837 0 6.75 L 0 7.5 C 0 9.985 2.015 12 4.5 12 L 9 12 C 11.485 12 13.5 9.985 13.5 7.5 L 13.5 6.75 C 13.493 5.837 13.215 4.946 12.702 4.191 C 13.233 2.816 13.113 1.275 12.375 0 C 10.711 0 9.162 0.848 8.266 2.25 Z" fill-opacity="var(--1m6trwb, 0)" fill="var(--21h8s6, rgb(0, 0, 0))" height="12.000000134557656px" id="jEvqf77oh" transform="translate(6 3)" width="13.5px"/><path d="M 5.234 2.25 C 4.338 0.848 2.789 0 1.125 0 C 0.387 1.275 0.267 2.816 0.798 4.191 C 0.285 4.946 0.007 5.837 0 6.75 L 0 7.5 C 0 9.985 2.015 12 4.5 12 L 9 12 C 11.485 12 13.5 9.985 13.5 7.5 L 13.5 6.75 C 13.493 5.837 13.215 4.946 12.702 4.191 C 13.233 2.816 13.113 1.275 12.375 0 C 10.711 0 9.162 0.848 8.266 2.25 Z" fill="transparent" height="12.000000134557656px" id="tRijDoqp2" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(6 3)" width="13.5px"/><path d="M 0 6.75 L 0 3 C 0 1.343 1.343 0 3 0 L 3 0 C 4.657 0 6 1.343 6 3 L 6 6.75" fill="transparent" height="6.75px" id="ThwMvxByn" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(9.75 15)" width="6px"/><path d="M 9 6 L 6 6 C 4.343 6 3 4.657 3 3 C 3 1.343 1.657 0 0 0" fill="transparent" height="6px" id="YWB51DZZd" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(0.75 13.5)" width="9px"/></svg>';
var getProps4 = ({ alpha, color, height, id, width, width1, ...props }) => {
  return {
    ...props,
    ezTt3ayMo: color ?? props.ezTt3ayMo ?? "rgb(0, 0, 0)",
    lschgej4H: width1 ?? props.lschgej4H ?? 1.5,
    qxTvv_EBh: alpha ?? props.qxTvv_EBh
  };
};
var Component4 = /* @__PURE__ */ React4.forwardRef(function(props, ref) {
  const { style, className, layoutId, variant, ezTt3ayMo, lschgej4H, qxTvv_EBh, ...restProps } = getProps4(props);
  const href = useSVGTemplate4("2873462264", svg4);
  return /* @__PURE__ */ _jsx5(SVG4, {
    ...restProps,
    className: cx4("framer-d5drT", className),
    layoutId,
    ref,
    role: "presentation",
    style: { "--1m6trwb": qxTvv_EBh, "--21h8s6": ezTt3ayMo, "--pgex8v": lschgej4H, ...style },
    viewBox: "0 0 24 24",
    children: /* @__PURE__ */ _jsx5("use", { href })
  });
});
var css4 = [
  `.framer-d5drT { -webkit-mask: ${mask4}; aspect-ratio: 1; display: block; mask: ${mask4}; width: 24px; }`
];
var Icon4 = withCSS4(Component4, css4, "framer-d5drT");
Icon4.displayName = "Github Logo";
var mPx1B_W4m_default = Icon4;
addPropertyControls5(Icon4, {
  ezTt3ayMo: {
    defaultValue: "rgb(0, 0, 0)",
    hidden: false,
    title: "Color",
    type: ControlType5.Color
  },
  lschgej4H: {
    defaultValue: 1.5,
    displayStepper: true,
    hidden: false,
    max: 6,
    min: 0,
    step: 0.5,
    title: "Width",
    type: ControlType5.Number
  },
  qxTvv_EBh: {
    defaultValue: 0,
    displayStepper: true,
    hidden: false,
    max: 1,
    min: 0,
    step: 0.1,
    title: "Alpha",
    type: ControlType5.Number
  }
});

// archive:https://framerusercontent.com/modules/JobkNUK1O1ZGnqtwxMAZ/Xae2JGoo4TuYExD5xJft/alOmEUTkr.js
import { jsx as _jsx7 } from "react/jsx-runtime";
import {
  addFonts,
  addPropertyControls as addPropertyControls7,
  ControlType as ControlType7,
  cx as cx6,
  Instance,
  Link,
  useComponentViewport,
  useLocaleInfo,
  useVariantState,
  withCSSOriginal as withCSS6
} from "unframer";
import { LayoutGroup, motion as motion6, MotionConfigContext } from "unframer";
import * as React6 from "react";
import { useRef as useRef2 } from "react";

// archive:https://framerusercontent.com/modules/SUBEdtCFaOJwrjN2Inhk/bznEUerLEqVVXGfsDOYE/pKERsxd4H.js
import { jsx as _jsx6 } from "react/jsx-runtime";
import { addPropertyControls as addPropertyControls6, ControlType as ControlType6, cx as cx5, motion as motion5, useSVGTemplate as useSVGTemplate5, withCSSOriginal as withCSS5 } from "unframer";
import * as React5 from "react";
import { forwardRef as forwardRef10 } from "react";
var mask5 = "var(--framer-icon-mask)";
var Base5 = /* @__PURE__ */ forwardRef10(function(props, ref) {
  return /* @__PURE__ */ _jsx6("svg", { ...props, ref, children: props.children });
});
var MotionSVG5 = motion5.create(Base5);
var SVG5 = /* @__PURE__ */ forwardRef10((props, ref) => {
  const { animated, layoutId, children, ...rest } = props;
  return animated ? /* @__PURE__ */ _jsx6(MotionSVG5, { ...rest, layoutId, ref, children }) : /* @__PURE__ */ _jsx6("svg", { ...rest, ref, children });
});
var svg5 = '<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 3.75 0 L 0 11.25 L 7.5 11.25 Z" fill-opacity="var(--1m6trwb, 0)" fill="var(--21h8s6, rgb(0, 0, 0))" height="11.25px" id="q_nKPtBGJ" transform="translate(2.25 6)" width="7.5px"/><path d="M 0 4.125 C 0 1.847 1.847 0 4.125 0 C 6.403 0 8.25 1.847 8.25 4.125 C 8.25 6.403 6.403 8.25 4.125 8.25 C 1.847 8.25 0 6.403 0 4.125 Z" fill-opacity="var(--1m6trwb, 0)" fill="var(--21h8s6, rgb(0, 0, 0))" height="8.25px" id="MpPyBdaZ4" transform="translate(10.5 3)" width="8.25px"/><path d="M 0 5.25 L 0 0 L 8.25 0 L 8.25 5.25 Z" fill-opacity="var(--1m6trwb, 0)" fill="var(--21h8s6, rgb(0, 0, 0))" height="5.25px" id="vndv5ExCK" transform="translate(12.75 14.25)" width="8.25px"/><path d="M 3.75 0 L 0 11.25 L 7.5 11.25 Z" fill="transparent" height="11.25px" id="vm9iwQat7" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(2.25 6)" width="7.5px"/><path d="M 0 4.125 C 0 1.847 1.847 0 4.125 0 C 6.403 0 8.25 1.847 8.25 4.125 C 8.25 6.403 6.403 8.25 4.125 8.25 C 1.847 8.25 0 6.403 0 4.125 Z" fill="transparent" height="8.25px" id="ZJXViX94I" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(10.5 3)" width="8.25px"/><path d="M 0 5.25 L 0 0 L 8.25 0 L 8.25 5.25 Z" fill="transparent" height="5.25px" id="sATOM9inG" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(12.75 14.25)" width="8.25px"/></svg>';
var getProps5 = ({ alpha, color, height, id, width, width1, ...props }) => {
  return {
    ...props,
    ezTt3ayMo: color ?? props.ezTt3ayMo ?? "rgb(0, 0, 0)",
    lschgej4H: width1 ?? props.lschgej4H ?? 1.5,
    qxTvv_EBh: alpha ?? props.qxTvv_EBh
  };
};
var Component5 = /* @__PURE__ */ React5.forwardRef(function(props, ref) {
  const { style, className, layoutId, variant, ezTt3ayMo, lschgej4H, qxTvv_EBh, ...restProps } = getProps5(props);
  const href = useSVGTemplate5("3151112179", svg5);
  return /* @__PURE__ */ _jsx6(SVG5, {
    ...restProps,
    className: cx5("framer-c2uAX", className),
    layoutId,
    ref,
    role: "presentation",
    style: { "--1m6trwb": qxTvv_EBh, "--21h8s6": ezTt3ayMo, "--pgex8v": lschgej4H, ...style },
    viewBox: "0 0 24 24",
    children: /* @__PURE__ */ _jsx6("use", { href })
  });
});
var css5 = [
  `.framer-c2uAX { -webkit-mask: ${mask5}; aspect-ratio: 1; display: block; mask: ${mask5}; width: 24px; }`
];
var Icon5 = withCSS5(Component5, css5, "framer-c2uAX");
Icon5.displayName = "Shapes";
var pKERsxd4H_default = Icon5;
addPropertyControls6(Icon5, {
  ezTt3ayMo: {
    defaultValue: "rgb(0, 0, 0)",
    hidden: false,
    title: "Color",
    type: ControlType6.Color
  },
  lschgej4H: {
    defaultValue: 1.5,
    displayStepper: true,
    hidden: false,
    max: 6,
    min: 0,
    step: 0.5,
    title: "Width",
    type: ControlType6.Number
  },
  qxTvv_EBh: {
    defaultValue: 0,
    displayStepper: true,
    hidden: false,
    max: 1,
    min: 0,
    step: 0.1,
    title: "Alpha",
    type: ControlType6.Number
  }
});

// archive:https://framerusercontent.com/modules/JobkNUK1O1ZGnqtwxMAZ/Xae2JGoo4TuYExD5xJft/alOmEUTkr.js
var enabledGestures = { jbBwvFZcS: { hover: true } };
var serializationHash = "framer-HzvK6";
var variantClassNames = { jbBwvFZcS: "framer-v-18ze7gi" };
function addPropertyOverrides(overrides, ...variants) {
  const nextOverrides = {};
  variants?.forEach((variant) => variant && Object.assign(nextOverrides, overrides[variant]));
  return nextOverrides;
}
var transition1 = { bounce: 0, delay: 0, duration: 0.4, type: "spring" };
var Transition = ({ value, children }) => {
  const config = React6.useContext(MotionConfigContext);
  const transition = value ?? config.transition;
  const contextValue = React6.useMemo(
    () => ({ ...config, transition }),
    [JSON.stringify(transition)]
  );
  return /* @__PURE__ */ _jsx7(MotionConfigContext.Provider, {
    value: contextValue,
    children
  });
};
var Variants = motion6.create(React6.Fragment);
var getProps6 = ({ height, id, link, socialIcon, width, ...props }) => {
  return {
    ...props,
    bxXc66UVE: socialIcon ?? props.bxXc66UVE ?? pKERsxd4H_default,
    m9g0xRg7y: link ?? props.m9g0xRg7y
  };
};
var createLayoutDependency = (props, variants) => {
  if (props.layoutDependency) return variants.join("-") + props.layoutDependency;
  return variants.join("-");
};
var Component6 = /* @__PURE__ */ React6.forwardRef(function(props, ref) {
  const fallbackRef = useRef2(null);
  const refBinding = ref ?? fallbackRef;
  const defaultLayoutId = React6.useId();
  const { activeLocale, setLocale } = useLocaleInfo();
  const componentViewport = useComponentViewport();
  const { style, className, layoutId, variant, bxXc66UVE, m9g0xRg7y, ...restProps } = getProps6(props);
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
    defaultVariant: "jbBwvFZcS",
    enabledGestures,
    ref: refBinding,
    variant,
    variantClassNames
  });
  const layoutDependency = createLayoutDependency(props, variants);
  const sharedStyleClassNames = [];
  const scopingClassNames = cx6(serializationHash, ...sharedStyleClassNames);
  return /* @__PURE__ */ _jsx7(LayoutGroup, {
    id: layoutId ?? defaultLayoutId,
    children: /* @__PURE__ */ _jsx7(Variants, {
      animate: variants,
      initial: false,
      children: /* @__PURE__ */ _jsx7(Transition, {
        value: transition1,
        children: /* @__PURE__ */ _jsx7(Link, {
          href: m9g0xRg7y,
          motionChild: true,
          nodeId: "jbBwvFZcS",
          openInNewTab: true,
          scopeId: "alOmEUTkr",
          children: /* @__PURE__ */ _jsx7(motion6.a, {
            ...restProps,
            ...gestureHandlers,
            className: `${cx6(scopingClassNames, "framer-18ze7gi", className, classNames)} framer-1kr0kcf`,
            "data-framer-name": "Variant 1",
            layoutDependency,
            layoutId: "jbBwvFZcS",
            ref: refBinding,
            style: { opacity: 1, ...style },
            variants: { "jbBwvFZcS-hover": { opacity: 0.8 } },
            ...addPropertyOverrides(
              { "jbBwvFZcS-hover": { "data-framer-name": void 0 } },
              baseVariant,
              gestureVariant
            ),
            children: /* @__PURE__ */ _jsx7(Instance, {
              animated: true,
              className: "framer-g2ie91",
              Component: bxXc66UVE,
              layoutDependency,
              layoutId: "ciceQaNUe",
              style: {
                "--1m6trwb": 0,
                "--21h8s6": "var(--token-7c781a1c-ad23-4257-8556-2db2ad59dc09, rgba(255, 255, 255, 0.6))",
                "--pgex8v": 1.5
              }
            })
          })
        })
      })
    })
  });
});
var css6 = [
  "@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }",
  ".framer-HzvK6.framer-1kr0kcf, .framer-HzvK6 .framer-1kr0kcf { display: block; }",
  ".framer-HzvK6.framer-18ze7gi { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; text-decoration: none; width: min-content; }",
  ".framer-HzvK6 .framer-g2ie91 { flex: none; height: var(--framer-aspect-ratio-supported, 14px); position: relative; width: 14px; }"
];
var FrameralOmEUTkr = withCSS6(Component6, css6, "framer-HzvK6");
var alOmEUTkr_default = FrameralOmEUTkr;
FrameralOmEUTkr.displayName = "Social Link";
FrameralOmEUTkr.defaultProps = { height: 14, width: 14 };
addPropertyControls7(FrameralOmEUTkr, {
  bxXc66UVE: {
    defaultValue: {
      identifier: "module:SUBEdtCFaOJwrjN2Inhk/bznEUerLEqVVXGfsDOYE/pKERsxd4H.js:default",
      moduleId: "SUBEdtCFaOJwrjN2Inhk"
    },
    setModuleId: "omX0gWFPqDwhaiWwf6ab",
    title: "Social Icon",
    type: ControlType7.VectorSetItem
  },
  m9g0xRg7y: { title: "Link", type: ControlType7.Link }
});
addFonts(FrameralOmEUTkr, [{ explicitInter: true, fonts: [] }], {
  supportsExplicitInterCodegen: true
});

// archive:https://framerusercontent.com/modules/SLPRZgqOiqrgmL7m4LZZ/DHmaYsV1l9pdIoRwTXgp/DnhIQXXET.js
import { jsx as _jsx9, jsxs as _jsxs2 } from "react/jsx-runtime";
import {
  addFonts as addFonts3,
  addPropertyControls as addPropertyControls9,
  ComponentViewportProvider,
  ControlType as ControlType9,
  cx as cx8,
  getFonts,
  RichText,
  SmartComponentScopedContainer,
  useComponentViewport as useComponentViewport3,
  useLocaleInfo as useLocaleInfo3,
  useVariantState as useVariantState3,
  withCSSOriginal as withCSS8
} from "unframer";
import { LayoutGroup as LayoutGroup3, motion as motion8, MotionConfigContext as MotionConfigContext3 } from "unframer";
import * as React8 from "react";
import { useRef as useRef4 } from "react";

// archive:https://framerusercontent.com/modules/rUPAaCanMp4As2qUUxms/6jtPn0PQpERWq6wB3Olo/SPDpo8QkO.js
import { jsx as _jsx8, jsxs as _jsxs } from "react/jsx-runtime";
import {
  addFonts as addFonts2,
  addPropertyControls as addPropertyControls8,
  ControlType as ControlType8,
  cx as cx7,
  useActiveVariantCallback,
  useComponentViewport as useComponentViewport2,
  useLocaleInfo as useLocaleInfo2,
  useOnVariantChange,
  useVariantState as useVariantState2,
  withCSSOriginal as withCSS7
} from "unframer";
import { LayoutGroup as LayoutGroup2, motion as motion7, MotionConfigContext as MotionConfigContext2 } from "unframer";
import * as React7 from "react";
import { useRef as useRef3 } from "react";
var cycleOrder = ["SjImHe1mt", "kro68op9e", "N7x44JQmd"];
var serializationHash2 = "framer-kuK8S";
var variantClassNames2 = {
  kro68op9e: "framer-v-1vqo3ih",
  N7x44JQmd: "framer-v-gl1mfd",
  SjImHe1mt: "framer-v-yj662"
};
function addPropertyOverrides2(overrides, ...variants) {
  const nextOverrides = {};
  variants?.forEach((variant) => variant && Object.assign(nextOverrides, overrides[variant]));
  return nextOverrides;
}
var transition12 = { duration: 0, type: "tween" };
var transition2 = { delay: 0, duration: 0.7, ease: [0.12, 0.23, 0.5, 1], type: "tween" };
var transformTemplate1 = (_, t) => `translate(-50%, -50%) ${t}`;
var Transition2 = ({ value, children }) => {
  const config = React7.useContext(MotionConfigContext2);
  const transition = value ?? config.transition;
  const contextValue = React7.useMemo(
    () => ({ ...config, transition }),
    [JSON.stringify(transition)]
  );
  return /* @__PURE__ */ _jsx8(MotionConfigContext2.Provider, {
    value: contextValue,
    children
  });
};
var Variants2 = motion7.create(React7.Fragment);
var humanReadableVariantMap = {
  "Available-2": "kro68op9e",
  Available: "SjImHe1mt",
  Unavailable: "N7x44JQmd"
};
var getProps7 = ({ height, id, width, ...props }) => {
  return {
    ...props,
    variant: humanReadableVariantMap[props.variant] ?? props.variant ?? "SjImHe1mt"
  };
};
var createLayoutDependency2 = (props, variants) => {
  if (props.layoutDependency) return variants.join("-") + props.layoutDependency;
  return variants.join("-");
};
var Component7 = /* @__PURE__ */ React7.forwardRef(function(props, ref) {
  const fallbackRef = useRef3(null);
  const refBinding = ref ?? fallbackRef;
  const defaultLayoutId = React7.useId();
  const { activeLocale, setLocale } = useLocaleInfo2();
  const componentViewport = useComponentViewport2();
  const { style, className, layoutId, variant, ...restProps } = getProps7(props);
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
  } = useVariantState2({
    cycleOrder,
    defaultVariant: "SjImHe1mt",
    ref: refBinding,
    variant,
    variantClassNames: variantClassNames2
  });
  const layoutDependency = createLayoutDependency2(props, variants);
  const { activeVariantCallback, delay } = useActiveVariantCallback(baseVariant);
  const onAppearmjwup1 = activeVariantCallback(async (...args) => {
    await delay(() => setVariant("kro68op9e"), 1e3);
  });
  const onAppear1kw2i04 = activeVariantCallback(async (...args) => {
    await delay(() => setVariant("SjImHe1mt"), 1e3);
  });
  useOnVariantChange(baseVariant, {
    default: onAppearmjwup1,
    kro68op9e: onAppear1kw2i04,
    N7x44JQmd: void 0
  });
  const sharedStyleClassNames = [];
  const scopingClassNames = cx7(serializationHash2, ...sharedStyleClassNames);
  return /* @__PURE__ */ _jsx8(LayoutGroup2, {
    id: layoutId ?? defaultLayoutId,
    children: /* @__PURE__ */ _jsx8(Variants2, {
      animate: variants,
      initial: false,
      children: /* @__PURE__ */ _jsx8(Transition2, {
        value: transition12,
        ...addPropertyOverrides2({ kro68op9e: { value: transition2 } }, baseVariant, gestureVariant),
        children: /* @__PURE__ */ _jsx8(motion7.div, {
          ...restProps,
          ...gestureHandlers,
          className: cx7(scopingClassNames, "framer-yj662", className, classNames),
          "data-framer-name": "Available",
          "data-highlight": true,
          layoutDependency,
          layoutId: "SjImHe1mt",
          ref: refBinding,
          style: { ...style },
          ...addPropertyOverrides2(
            {
              kro68op9e: { "data-framer-name": "Available-2" },
              N7x44JQmd: { "data-framer-name": "Unavailable", "data-highlight": void 0 }
            },
            baseVariant,
            gestureVariant
          ),
          children: /* @__PURE__ */ _jsxs(motion7.div, {
            className: "framer-13b2sao",
            "data-framer-name": "Pulser",
            layoutDependency,
            layoutId: "Vk1iLY1ET",
            children: [
              /* @__PURE__ */ _jsx8(motion7.div, {
                className: "framer-17j0gbx",
                "data-framer-name": "Pulsing",
                layoutDependency,
                layoutId: "DYqDoek3F",
                style: {
                  backgroundColor: "rgb(0, 255, 111)",
                  borderBottomLeftRadius: 10,
                  borderBottomRightRadius: 10,
                  borderTopLeftRadius: 10,
                  borderTopRightRadius: 10,
                  opacity: 0.5
                },
                variants: {
                  kro68op9e: {
                    borderBottomLeftRadius: 100,
                    borderBottomRightRadius: 100,
                    borderTopLeftRadius: 100,
                    borderTopRightRadius: 100,
                    opacity: 0
                  },
                  N7x44JQmd: { backgroundColor: "rgb(237, 49, 49)" }
                },
                ...addPropertyOverrides2(
                  { kro68op9e: { transformTemplate: transformTemplate1 } },
                  baseVariant,
                  gestureVariant
                )
              }),
              /* @__PURE__ */ _jsx8(motion7.div, {
                className: "framer-13z6ewr",
                "data-framer-name": "Solid",
                layoutDependency,
                layoutId: "gljuONmb1",
                style: {
                  backgroundColor: "rgb(0, 255, 111)",
                  borderBottomLeftRadius: 10,
                  borderBottomRightRadius: 10,
                  borderTopLeftRadius: 10,
                  borderTopRightRadius: 10,
                  boxShadow: "0px 0px 20px 0px rgba(80, 112, 86, 0.5)"
                },
                variants: {
                  kro68op9e: {
                    borderBottomLeftRadius: 100,
                    borderBottomRightRadius: 100,
                    borderTopLeftRadius: 100,
                    borderTopRightRadius: 100
                  },
                  N7x44JQmd: {
                    backgroundColor: "rgb(237, 49, 49)",
                    boxShadow: "0px 0px 20px 0px rgba(237, 49, 49, 0.5)"
                  }
                }
              })
            ]
          })
        })
      })
    })
  });
});
var css7 = [
  "@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }",
  ".framer-kuK8S.framer-yqeoto, .framer-kuK8S .framer-yqeoto { display: block; }",
  ".framer-kuK8S.framer-yj662 { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: min-content; }",
  ".framer-kuK8S .framer-13b2sao { aspect-ratio: 1 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 6px); overflow: visible; position: relative; width: 6px; }",
  ".framer-kuK8S .framer-17j0gbx { flex: none; height: 6px; left: calc(50.00000000000002% - 6px / 2); overflow: hidden; position: absolute; top: calc(50.00000000000002% - 6px / 2); width: 6px; will-change: var(--framer-will-change-override, transform); }",
  ".framer-kuK8S .framer-13z6ewr { bottom: 0px; flex: none; left: 0px; overflow: hidden; position: absolute; right: 0px; top: 0px; will-change: var(--framer-will-change-override, transform); }",
  ".framer-kuK8S.framer-v-1vqo3ih .framer-17j0gbx { aspect-ratio: 1 / 1; height: var(--framer-aspect-ratio-supported, 48px); left: 50%; top: 50%; width: 48px; }"
];
var FramerSPDpo8QkO = withCSS7(Component7, css7, "framer-kuK8S");
var SPDpo8QkO_default = FramerSPDpo8QkO;
FramerSPDpo8QkO.displayName = "Availability";
FramerSPDpo8QkO.defaultProps = { height: 6, width: 6 };
addPropertyControls8(FramerSPDpo8QkO, {
  variant: {
    options: ["SjImHe1mt", "kro68op9e", "N7x44JQmd"],
    optionTitles: ["Available", "Available-2", "Unavailable"],
    title: "Variant",
    type: ControlType8.Enum
  }
});
addFonts2(FramerSPDpo8QkO, [{ explicitInter: true, fonts: [] }], {
  supportsExplicitInterCodegen: true
});

// archive:https://framerusercontent.com/modules/SLPRZgqOiqrgmL7m4LZZ/DHmaYsV1l9pdIoRwTXgp/DnhIQXXET.js
var AvailabilityFonts = getFonts(SPDpo8QkO_default);
var cycleOrder2 = ["zt94Kgoc1", "JYbXnzNgH"];
var serializationHash3 = "framer-NJdB6";
var variantClassNames3 = { JYbXnzNgH: "framer-v-5ltz6g", zt94Kgoc1: "framer-v-3tl19q" };
function addPropertyOverrides3(overrides, ...variants) {
  const nextOverrides = {};
  variants?.forEach((variant) => variant && Object.assign(nextOverrides, overrides[variant]));
  return nextOverrides;
}
var transition13 = { bounce: 0.2, delay: 0, duration: 0.4, type: "spring" };
var Transition3 = ({ value, children }) => {
  const config = React8.useContext(MotionConfigContext3);
  const transition = value ?? config.transition;
  const contextValue = React8.useMemo(
    () => ({ ...config, transition }),
    [JSON.stringify(transition)]
  );
  return /* @__PURE__ */ _jsx9(MotionConfigContext3.Provider, {
    value: contextValue,
    children
  });
};
var Variants3 = motion8.create(React8.Fragment);
var humanReadableVariantMap2 = { Available: "zt94Kgoc1", Unavailabe: "JYbXnzNgH" };
var getProps8 = ({ height, id, width, ...props }) => {
  return {
    ...props,
    variant: humanReadableVariantMap2[props.variant] ?? props.variant ?? "zt94Kgoc1"
  };
};
var createLayoutDependency3 = (props, variants) => {
  if (props.layoutDependency) return variants.join("-") + props.layoutDependency;
  return variants.join("-");
};
var Component8 = /* @__PURE__ */ React8.forwardRef(function(props, ref) {
  const fallbackRef = useRef4(null);
  const refBinding = ref ?? fallbackRef;
  const defaultLayoutId = React8.useId();
  const { activeLocale, setLocale } = useLocaleInfo3();
  const componentViewport = useComponentViewport3();
  const { style, className, layoutId, variant, ...restProps } = getProps8(props);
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
  } = useVariantState3({
    cycleOrder: cycleOrder2,
    defaultVariant: "zt94Kgoc1",
    ref: refBinding,
    variant,
    variantClassNames: variantClassNames3
  });
  const layoutDependency = createLayoutDependency3(props, variants);
  const sharedStyleClassNames = [];
  const scopingClassNames = cx8(serializationHash3, ...sharedStyleClassNames);
  return /* @__PURE__ */ _jsx9(LayoutGroup3, {
    id: layoutId ?? defaultLayoutId,
    children: /* @__PURE__ */ _jsx9(Variants3, {
      animate: variants,
      initial: false,
      children: /* @__PURE__ */ _jsx9(Transition3, {
        value: transition13,
        children: /* @__PURE__ */ _jsxs2(motion8.div, {
          ...restProps,
          ...gestureHandlers,
          className: cx8(scopingClassNames, "framer-3tl19q", className, classNames),
          "data-framer-name": "Available",
          layoutDependency,
          layoutId: "zt94Kgoc1",
          ref: refBinding,
          style: { ...style },
          ...addPropertyOverrides3(
            { JYbXnzNgH: { "data-framer-name": "Unavailabe" } },
            baseVariant,
            gestureVariant
          ),
          children: [
            /* @__PURE__ */ _jsx9(ComponentViewportProvider, {
              height: 6,
              y: (componentViewport?.y || 0) + (0 + ((componentViewport?.height || 19.5) - 0 - 6) / 2),
              children: /* @__PURE__ */ _jsx9(SmartComponentScopedContainer, {
                className: "framer-1nnrsi5-container",
                isModuleExternal: true,
                layoutDependency,
                layoutId: "cQJ7TP_vG-container",
                nodeId: "cQJ7TP_vG",
                rendersWithMotion: true,
                scopeId: "DnhIQXXET",
                children: /* @__PURE__ */ _jsx9(SPDpo8QkO_default, {
                  height: "100%",
                  id: "cQJ7TP_vG",
                  layoutId: "cQJ7TP_vG",
                  variant: "SjImHe1mt",
                  width: "100%",
                  ...addPropertyOverrides3(
                    { JYbXnzNgH: { variant: "N7x44JQmd" } },
                    baseVariant,
                    gestureVariant
                  )
                })
              })
            }),
            /* @__PURE__ */ _jsx9(RichText, {
              __fromCanvasComponent: true,
              children: /* @__PURE__ */ _jsx9(React8.Fragment, {
                children: /* @__PURE__ */ _jsx9(motion8.p, {
                  style: {
                    "--font-selector": "SW50ZXItVmFyaWFibGVWRj1JbTl3YzNvaUlETXlMQ0FpZDJkb2RDSWdOVEF3",
                    "--framer-font-family": '"Inter Variable", "Inter Placeholder", sans-serif',
                    "--framer-font-size": "14px",
                    "--framer-font-variation-axes": 'var(--extracted-2gg91v, "opsz" 32, "wght" 500)',
                    "--framer-letter-spacing": "-0.04em",
                    "--framer-line-height": "1.4em",
                    "--framer-text-alignment": "left",
                    "--framer-text-color": "var(--extracted-r6o4lv, rgb(0, 255, 111))"
                  },
                  children: "Available"
                })
              }),
              className: "framer-dm7nmi",
              fonts: ["Inter-Variable"],
              layoutDependency,
              layoutId: "UzU3DrTYB",
              style: {
                "--extracted-2gg91v": '"opsz" 32, "wght" 500',
                "--extracted-r6o4lv": "rgb(0, 255, 111)",
                "--framer-link-text-color": "rgb(0, 153, 255)",
                "--framer-link-text-decoration": "underline"
              },
              variants: { JYbXnzNgH: { "--extracted-r6o4lv": "rgb(255, 0, 0)" } },
              verticalAlignment: "top",
              withExternalLayout: true,
              ...addPropertyOverrides3(
                {
                  JYbXnzNgH: {
                    children: /* @__PURE__ */ _jsx9(React8.Fragment, {
                      children: /* @__PURE__ */ _jsx9(motion8.p, {
                        style: {
                          "--font-selector": "SW50ZXItVmFyaWFibGVWRj1JbTl3YzNvaUlETXlMQ0FpZDJkb2RDSWdOVEF3",
                          "--framer-font-family": '"Inter Variable", "Inter Placeholder", sans-serif',
                          "--framer-font-size": "14px",
                          "--framer-font-variation-axes": 'var(--extracted-2gg91v, "opsz" 32, "wght" 500)',
                          "--framer-letter-spacing": "-0.04em",
                          "--framer-line-height": "1.4em",
                          "--framer-text-alignment": "left",
                          "--framer-text-color": "var(--extracted-r6o4lv, rgb(255, 0, 0))"
                        },
                        children: "Unavailable"
                      })
                    })
                  }
                },
                baseVariant,
                gestureVariant
              )
            })
          ]
        })
      })
    })
  });
});
var css8 = [
  "@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }",
  ".framer-NJdB6.framer-8lh3ig, .framer-NJdB6 .framer-8lh3ig { display: block; }",
  ".framer-NJdB6.framer-3tl19q { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 4px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: min-content; }",
  ".framer-NJdB6 .framer-1nnrsi5-container { flex: none; height: auto; position: relative; width: auto; }",
  ".framer-NJdB6 .framer-dm7nmi { -webkit-user-select: none; flex: none; height: auto; pointer-events: none; position: relative; user-select: none; white-space: pre; width: auto; }"
];
var FramerDnhIQXXET = withCSS8(Component8, css8, "framer-NJdB6");
var DnhIQXXET_default = FramerDnhIQXXET;
FramerDnhIQXXET.displayName = "Avialability Badge";
FramerDnhIQXXET.defaultProps = { height: 19.5, width: 60.5 };
addPropertyControls9(FramerDnhIQXXET, {
  variant: {
    options: ["zt94Kgoc1", "JYbXnzNgH"],
    optionTitles: ["Available", "Unavailabe"],
    title: "Variant",
    type: ControlType9.Enum
  }
});
var variationAxes = [
  { defaultValue: 14, maxValue: 32, minValue: 14, name: "Optical size", tag: "opsz" },
  { defaultValue: 400, maxValue: 900, minValue: 100, name: "Weight", tag: "wght" }
];
addFonts3(
  FramerDnhIQXXET,
  [
    {
      explicitInter: true,
      fonts: [
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F",
          url: "https://framerusercontent.com/assets/mYcqTSergLb16PdbJJQMl9ebYm4.woff2",
          variationAxes,
          weight: "400"
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116",
          url: "https://framerusercontent.com/assets/ZRl8AlxwsX1m7xS1eJCiSPbztg.woff2",
          variationAxes,
          weight: "400"
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange: "U+1F00-1FFF",
          url: "https://framerusercontent.com/assets/nhSQpBRqFmXNUBY2p5SENQ8NplQ.woff2",
          variationAxes,
          weight: "400"
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange: "U+0370-03FF",
          url: "https://framerusercontent.com/assets/DYHjxG0qXjopUuruoacfl5SA.woff2",
          variationAxes,
          weight: "400"
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF",
          url: "https://framerusercontent.com/assets/s7NH6sl7w4NU984r5hcmo1tPSYo.woff2",
          variationAxes,
          weight: "400"
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
          url: "https://framerusercontent.com/assets/7lw0VWkeXrGYJT05oB3DsFy8BaY.woff2",
          variationAxes,
          weight: "400"
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB",
          url: "https://framerusercontent.com/assets/wx5nfqEgOXnxuFaxB0Mn9OhmcZA.woff2",
          variationAxes,
          weight: "400"
        }
      ]
    },
    ...AvailabilityFonts
  ],
  { supportsExplicitInterCodegen: true }
);

// archive:https://framerusercontent.com/modules/rTU2Mo4WvAVrPhnCTIsy/WKgPoJPIgbHfueQ8bTZQ/CEvcHmoNy.js
var TimeDateFonts = getFonts2(Time);
var SocialLinkFonts = getFonts2(alOmEUTkr_default);
var AvialabilityBadgeFonts = getFonts2(DnhIQXXET_default);
var AvialabilityBadgeControls = getPropertyControls(DnhIQXXET_default);
var cycleOrder3 = ["q1TXZWnrQ", "rivrDZ8U8"];
var serializationHash4 = "framer-iy5nr";
var variantClassNames4 = { q1TXZWnrQ: "framer-v-19k1gfw", rivrDZ8U8: "framer-v-11hx9hj" };
function addPropertyOverrides4(overrides, ...variants) {
  const nextOverrides = {};
  variants?.forEach((variant) => variant && Object.assign(nextOverrides, overrides[variant]));
  return nextOverrides;
}
var transition14 = { bounce: 0.4, delay: 0, duration: 0.8, type: "spring" };
var toResponsiveImage = (value) => {
  if (typeof value === "object" && value !== null && typeof value.src === "string") {
    return value;
  }
  return typeof value === "string" ? { src: value } : void 0;
};
var Transition4 = ({ value, children }) => {
  const config = React9.useContext(MotionConfigContext4);
  const transition = value ?? config.transition;
  const contextValue = React9.useMemo(
    () => ({ ...config, transition }),
    [JSON.stringify(transition)]
  );
  return /* @__PURE__ */ _jsx10(MotionConfigContext4.Provider, {
    value: contextValue,
    children
  });
};
var Variants4 = motion9.create(React9.Fragment);
var humanReadableEnumMap = { Available: "zt94Kgoc1", Unavailabe: "JYbXnzNgH" };
var humanReadableVariantMap3 = { "Dynamic Info": "q1TXZWnrQ", "Menu S Open": "rivrDZ8U8" };
var getProps9 = ({ availability, click, height, id, image, info, name1, width, ...props }) => {
  return {
    ...props,
    EEceuVpki: image ?? props.EEceuVpki ?? {
      alt: "a man smiling for the camera",
      pixelHeight: 4016,
      pixelWidth: 6016,
      src: embeddedAsset0,
      srcSet: void 0
    },
    Erp8Dfh2h: info ?? props.Erp8Dfh2h ?? "Designer",
    ITfvleUbC: name1 ?? props.ITfvleUbC ?? "James Doe",
    lb23bGA1S: click ?? props.lb23bGA1S,
    MquaEAzjp: humanReadableEnumMap[availability] ?? availability ?? props.MquaEAzjp ?? "zt94Kgoc1",
    variant: humanReadableVariantMap3[props.variant] ?? props.variant ?? "q1TXZWnrQ"
  };
};
var createLayoutDependency4 = (props, variants) => {
  if (props.layoutDependency) return variants.join("-") + props.layoutDependency;
  return variants.join("-");
};
var Component9 = /* @__PURE__ */ React9.forwardRef(function(props, ref) {
  const fallbackRef = useRef5(null);
  const refBinding = ref ?? fallbackRef;
  const defaultLayoutId = React9.useId();
  const { activeLocale, setLocale } = useLocaleInfo4();
  const componentViewport = useComponentViewport4();
  const {
    style,
    className,
    layoutId,
    variant,
    EEceuVpki,
    ITfvleUbC,
    Erp8Dfh2h,
    lb23bGA1S,
    MquaEAzjp,
    ...restProps
  } = getProps9(props);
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
  } = useVariantState4({
    cycleOrder: cycleOrder3,
    defaultVariant: "q1TXZWnrQ",
    ref: refBinding,
    variant,
    variantClassNames: variantClassNames4
  });
  const layoutDependency = createLayoutDependency4(props, variants);
  const { activeVariantCallback, delay } = useActiveVariantCallback2(baseVariant);
  const onMouseLeave16e3juj = activeVariantCallback(async (...args) => {
    setGestureState({ isHovered: false });
    setVariant("q1TXZWnrQ");
  });
  const onTapfthxr5 = activeVariantCallback(async (...args) => {
    if (lb23bGA1S) {
      const res = await lb23bGA1S(...args);
      if (res === false) return false;
    }
    setVariant("rivrDZ8U8");
  });
  const onTaplb4z7d = activeVariantCallback(async (...args) => {
    if (lb23bGA1S) {
      const res = await lb23bGA1S(...args);
      if (res === false) return false;
    }
    setVariant("q1TXZWnrQ");
  });
  const sharedStyleClassNames = [];
  const scopingClassNames = cx9(serializationHash4, ...sharedStyleClassNames);
  return /* @__PURE__ */ _jsx10(LayoutGroup4, {
    id: layoutId ?? defaultLayoutId,
    children: /* @__PURE__ */ _jsx10(Variants4, {
      animate: variants,
      initial: false,
      children: /* @__PURE__ */ _jsx10(Transition4, {
        value: transition14,
        children: /* @__PURE__ */ _jsxs3(motion9.div, {
          ...restProps,
          ...gestureHandlers,
          className: cx9(scopingClassNames, "framer-19k1gfw", className, classNames),
          "data-framer-name": "Dynamic Info",
          layoutDependency,
          layoutId: "q1TXZWnrQ",
          ref: refBinding,
          style: { ...style },
          ...addPropertyOverrides4(
            {
              rivrDZ8U8: {
                "data-framer-name": "Menu S Open",
                "data-highlight": true,
                onMouseLeave: onMouseLeave16e3juj
              }
            },
            baseVariant,
            gestureVariant
          ),
          children: [
            /* @__PURE__ */ _jsx10(motion9.div, {
              className: "framer-atpdc4",
              "data-framer-name": "Border",
              layoutDependency,
              layoutId: "hVRhTjx0E",
              children: /* @__PURE__ */ _jsx10(motion9.div, {
                className: "framer-g0n97j",
                "data-framer-name": "Shadow",
                layoutDependency,
                layoutId: "vodE1nCQX",
                style: {
                  borderTopRightRadius: 12,
                  boxShadow: "8px -34px 0px 1px var(--token-219f5dfb-8273-458b-b226-261a14316de6, rgb(5, 5, 5))"
                },
                variants: { rivrDZ8U8: { borderTopRightRadius: 32 } }
              })
            }),
            /* @__PURE__ */ _jsxs3(motion9.div, {
              className: "framer-1kq2069",
              "data-framer-name": "Content",
              layoutDependency,
              layoutId: "ewJz5YzPF",
              style: {
                backgroundColor: "var(--token-219f5dfb-8273-458b-b226-261a14316de6, rgb(5, 5, 5))",
                borderBottomLeftRadius: 20,
                borderBottomRightRadius: 20
              },
              children: [
                /* @__PURE__ */ _jsxs3(motion9.div, {
                  className: "framer-pdg500",
                  "data-framer-name": "Top",
                  role: "button",
                  onKeyDown: event => { if (event.key === " ") event.preventDefault(); },
                  onKeyUp: event => { if (event.key === " ") (baseVariant === "rivrDZ8U8" ? onTaplb4z7d : onTapfthxr5)(event); },
                  "aria-label": "Profile details",
                  "aria-expanded": baseVariant === "rivrDZ8U8",
                  "data-highlight": true,
                  layoutDependency,
                  layoutId: "TFgcmhlSv",
                  onTap: onTapfthxr5,
                  ...addPropertyOverrides4(
                    { rivrDZ8U8: { onTap: onTaplb4z7d } },
                    baseVariant,
                    gestureVariant
                  ),
                  children: [
                    /* @__PURE__ */ _jsxs3(motion9.div, {
                      className: "framer-13ysulw",
                      "data-framer-name": "User",
                      layoutDependency,
                      layoutId: "kp6IAYADM",
                      children: [
                        /* @__PURE__ */ _jsx10(Image, {
                          background: {
                            alt: "a man smiling for the camera",
                            fit: "fill",
                            loading: getLoadingLazyAtYPosition(
                              (componentViewport?.y || 0) + 0 + 0 + 8 + 0 + 0 + 0.3
                            ),
                            pixelHeight: 4016,
                            pixelWidth: 6016,
                            sizes: "34px",
                            ...toResponsiveImage(EEceuVpki)
                          },
                          className: "framer-1du4qq9",
                          layoutDependency,
                          layoutId: "sLunDZznh",
                          style: {
                            borderBottomLeftRadius: 24,
                            borderBottomRightRadius: 24,
                            borderTopLeftRadius: 24,
                            borderTopRightRadius: 24
                          },
                          ...addPropertyOverrides4(
                            {
                              rivrDZ8U8: {
                                background: {
                                  alt: "a man smiling for the camera",
                                  fit: "fill",
                                  loading: getLoadingLazyAtYPosition(
                                    (componentViewport?.y || 0) + 0 + 0 + 12 + 0 + 0 + 0.3
                                  ),
                                  pixelHeight: 4016,
                                  pixelWidth: 6016,
                                  sizes: "34px",
                                  ...toResponsiveImage(EEceuVpki)
                                }
                              }
                            },
                            baseVariant,
                            gestureVariant
                          )
                        }),
                        /* @__PURE__ */ _jsxs3(motion9.div, {
                          className: "framer-17gogy",
                          "data-framer-name": "Info",
                          layoutDependency,
                          layoutId: "OYGmWeAJO",
                          children: [
                            /* @__PURE__ */ _jsx10(RichText2, {
                              __fromCanvasComponent: true,
                              children: /* @__PURE__ */ _jsx10(React9.Fragment, {
                                children: /* @__PURE__ */ _jsx10(motion9.p, {
                                  style: {
                                    "--font-selector": "SW50ZXItVmFyaWFibGVWRj1JbTl3YzNvaUlETXlMQ0FpZDJkb2RDSWdOVEF3",
                                    "--framer-font-family": '"Inter Variable", "Inter Placeholder", sans-serif',
                                    "--framer-font-size": "14px",
                                    "--framer-font-variation-axes": 'var(--extracted-2gg91v, "opsz" 32, "wght" 500)',
                                    "--framer-letter-spacing": "-0.04em",
                                    "--framer-text-color": "var(--extracted-r6o4lv, var(--token-ebcf8ca9-ce71-4997-becf-1569f80078a3, rgb(255, 255, 255)))"
                                  },
                                  children: "James Doe"
                                })
                              }),
                              className: "framer-2trp4w",
                              fonts: ["Inter-Variable"],
                              layoutDependency,
                              layoutId: "z29lE1aFj",
                              style: {
                                "--extracted-2gg91v": '"opsz" 32, "wght" 500',
                                "--extracted-r6o4lv": "var(--token-ebcf8ca9-ce71-4997-becf-1569f80078a3, rgb(255, 255, 255))",
                                "--framer-link-text-color": "rgb(0, 153, 255)",
                                "--framer-link-text-decoration": "underline"
                              },
                              text: ITfvleUbC,
                              verticalAlignment: "top",
                              withExternalLayout: true
                            }),
                            /* @__PURE__ */ _jsx10(RichText2, {
                              __fromCanvasComponent: true,
                              children: /* @__PURE__ */ _jsx10(React9.Fragment, {
                                children: /* @__PURE__ */ _jsx10(motion9.p, {
                                  style: {
                                    "--font-selector": "SW50ZXItVmFyaWFibGVWRj1JbTl3YzNvaUlETXlMQ0FpZDJkb2RDSWdOVEF3",
                                    "--framer-font-family": '"Inter Variable", "Inter Placeholder", sans-serif',
                                    "--framer-font-size": "14px",
                                    "--framer-font-variation-axes": 'var(--extracted-2gg91v, "opsz" 32, "wght" 500)',
                                    "--framer-letter-spacing": "-0.04em",
                                    "--framer-text-color": "var(--extracted-r6o4lv, var(--token-7c781a1c-ad23-4257-8556-2db2ad59dc09, rgba(255, 255, 255, 0.6)))"
                                  },
                                  children: "Designer"
                                })
                              }),
                              className: "framer-17177wc",
                              fonts: ["Inter-Variable"],
                              layoutDependency,
                              layoutId: "lTb2825tk",
                              style: {
                                "--extracted-2gg91v": '"opsz" 32, "wght" 500',
                                "--extracted-r6o4lv": "var(--token-7c781a1c-ad23-4257-8556-2db2ad59dc09, rgba(255, 255, 255, 0.6))",
                                "--framer-link-text-color": "rgb(0, 153, 255)",
                                "--framer-link-text-decoration": "underline"
                              },
                              text: Erp8Dfh2h,
                              verticalAlignment: "top",
                              withExternalLayout: true
                            })
                          ]
                        })
                      ]
                    }),
                    /* @__PURE__ */ _jsx10(ComponentViewportProvider2, {
                      children: /* @__PURE__ */ _jsx10(SmartComponentScopedContainer2, {
                        className: "framer-n78psa-container",
                        isAuthoredByUser: true,
                        isModuleExternal: true,
                        layoutDependency,
                        layoutId: "dCcOmFe8m-container",
                        nodeId: "dCcOmFe8m",
                        rendersWithMotion: true,
                        scopeId: "CEvcHmoNy",
                        children: /* @__PURE__ */ _jsx10(Time, {
                          color: "var(--token-ebcf8ca9-ce71-4997-becf-1569f80078a3, rgb(255, 255, 255))",
                          font: {
                            fontFamily: '"Inter Display", "Inter Display Placeholder", sans-serif',
                            fontFeatureSettings: "'cv01' on, 'zero' on",
                            fontSize: "14px",
                            fontStyle: "normal",
                            fontWeight: 500,
                            letterSpacing: "-0.04em",
                            lineHeight: "1em"
                          },
                          height: "100%",
                          id: "dCcOmFe8m",
                          layoutId: "dCcOmFe8m",
                          monthFormat: "long",
                          outputType: "time",
                          showMinutes: true,
                          showMonth: true,
                          showSeconds: false,
                          showWeekday: true,
                          showYear: true,
                          tabularFont: true,
                          timeFormat: "12h",
                          width: "100%"
                        })
                      })
                    })
                  ]
                }),
                /* @__PURE__ */ _jsxs3(motion9.div, {
                  className: "framer-jgnyw5",
                  "data-framer-name": "Bottom",
                  layoutDependency,
                  layoutId: "RzqNSQoSf",
                  style: { opacity: 0 },
                  variants: { rivrDZ8U8: { opacity: 1 } },
                  children: [
                    /* @__PURE__ */ _jsxs3(motion9.div, {
                      className: "framer-1ho1ocw",
                      "data-framer-name": "Social Links",
                      layoutDependency,
                      layoutId: "pUOfSeOUV",
                      children: [
                        /* @__PURE__ */ _jsx10(ComponentViewportProvider2, {
                          height: 14,
                          y: (componentViewport?.y || 0) + 0 + 0 + 8 + 45.6 + 2.5 + 0,
                          ...addPropertyOverrides4(
                            {
                              rivrDZ8U8: {
                                y: (componentViewport?.y || 0) + 0 + 0 + 12 + 45.6 + 2.5 + 0
                              }
                            },
                            baseVariant,
                            gestureVariant
                          ),
                          children: /* @__PURE__ */ _jsx10(SmartComponentScopedContainer2, {
                            className: "framer-g8ap1x-container",
                            layoutDependency,
                            layoutId: "fFp0446Dg-container",
                            nodeId: "fFp0446Dg",
                            rendersWithMotion: true,
                            scopeId: "CEvcHmoNy",
                            children: /* @__PURE__ */ _jsx10(alOmEUTkr_default, {
                              bxXc66UVE: Xx_sbLkzD_default,
                              height: "100%",
                              id: "fFp0446Dg",
                              layoutId: "fFp0446Dg",
                              m9g0xRg7y: "x.com",
                              width: "100%"
                            })
                          })
                        }),
                        /* @__PURE__ */ _jsx10(ComponentViewportProvider2, {
                          height: 14,
                          y: (componentViewport?.y || 0) + 0 + 0 + 8 + 45.6 + 2.5 + 0,
                          ...addPropertyOverrides4(
                            {
                              rivrDZ8U8: {
                                y: (componentViewport?.y || 0) + 0 + 0 + 12 + 45.6 + 2.5 + 0
                              }
                            },
                            baseVariant,
                            gestureVariant
                          ),
                          children: /* @__PURE__ */ _jsx10(SmartComponentScopedContainer2, {
                            className: "framer-1g0p51l-container",
                            layoutDependency,
                            layoutId: "hdKRopo1A-container",
                            nodeId: "hdKRopo1A",
                            rendersWithMotion: true,
                            scopeId: "CEvcHmoNy",
                            children: /* @__PURE__ */ _jsx10(alOmEUTkr_default, {
                              bxXc66UVE: hNcHJzSkR_default,
                              height: "100%",
                              id: "hdKRopo1A",
                              layoutId: "hdKRopo1A",
                              m9g0xRg7y: "linkedin.com",
                              width: "100%"
                            })
                          })
                        }),
                        /* @__PURE__ */ _jsx10(ComponentViewportProvider2, {
                          height: 14,
                          y: (componentViewport?.y || 0) + 0 + 0 + 8 + 45.6 + 2.5 + 0,
                          ...addPropertyOverrides4(
                            {
                              rivrDZ8U8: {
                                y: (componentViewport?.y || 0) + 0 + 0 + 12 + 45.6 + 2.5 + 0
                              }
                            },
                            baseVariant,
                            gestureVariant
                          ),
                          children: /* @__PURE__ */ _jsx10(SmartComponentScopedContainer2, {
                            className: "framer-nwei91-container",
                            layoutDependency,
                            layoutId: "qtn6vNntR-container",
                            nodeId: "qtn6vNntR",
                            rendersWithMotion: true,
                            scopeId: "CEvcHmoNy",
                            children: /* @__PURE__ */ _jsx10(alOmEUTkr_default, {
                              bxXc66UVE: mPx1B_W4m_default,
                              height: "100%",
                              id: "qtn6vNntR",
                              layoutId: "qtn6vNntR",
                              m9g0xRg7y: "github.com",
                              width: "100%"
                            })
                          })
                        }),
                        /* @__PURE__ */ _jsx10(ComponentViewportProvider2, {
                          height: 14,
                          y: (componentViewport?.y || 0) + 0 + 0 + 8 + 45.6 + 2.5 + 0,
                          ...addPropertyOverrides4(
                            {
                              rivrDZ8U8: {
                                y: (componentViewport?.y || 0) + 0 + 0 + 12 + 45.6 + 2.5 + 0
                              }
                            },
                            baseVariant,
                            gestureVariant
                          ),
                          children: /* @__PURE__ */ _jsx10(SmartComponentScopedContainer2, {
                            className: "framer-x5zhyy-container",
                            layoutDependency,
                            layoutId: "c1g7Nxpe_-container",
                            nodeId: "c1g7Nxpe_",
                            rendersWithMotion: true,
                            scopeId: "CEvcHmoNy",
                            children: /* @__PURE__ */ _jsx10(alOmEUTkr_default, {
                              bxXc66UVE: QAgTWZoLn_default,
                              height: "100%",
                              id: "c1g7Nxpe_",
                              layoutId: "c1g7Nxpe_",
                              m9g0xRg7y: "framer.com",
                              width: "100%"
                            })
                          })
                        })
                      ]
                    }),
                    /* @__PURE__ */ _jsx10(ComponentViewportProvider2, {
                      height: 19,
                      y: (componentViewport?.y || 0) + 0 + 0 + 8 + 45.6 + 0,
                      ...addPropertyOverrides4(
                        { rivrDZ8U8: { y: (componentViewport?.y || 0) + 0 + 0 + 12 + 45.6 + 0 } },
                        baseVariant,
                        gestureVariant
                      ),
                      children: /* @__PURE__ */ _jsx10(SmartComponentScopedContainer2, {
                        className: "framer-1r45727-container",
                        layoutDependency,
                        layoutId: "nn9yyOxQJ-container",
                        nodeId: "nn9yyOxQJ",
                        rendersWithMotion: true,
                        scopeId: "CEvcHmoNy",
                        children: /* @__PURE__ */ _jsx10(DnhIQXXET_default, {
                          height: "100%",
                          id: "nn9yyOxQJ",
                          layoutId: "nn9yyOxQJ",
                          variant: MquaEAzjp,
                          width: "100%"
                        })
                      })
                    })
                  ]
                })
              ]
            }),
            /* @__PURE__ */ _jsx10(motion9.div, {
              className: "framer-ssn41o",
              "data-framer-name": "Border",
              layoutDependency,
              layoutId: "h4wsrO7Y1",
              children: /* @__PURE__ */ _jsx10(motion9.div, {
                className: "framer-1wtviby",
                "data-framer-name": "Shadow",
                layoutDependency,
                layoutId: "eQAEWmngN",
                style: {
                  borderTopLeftRadius: 12,
                  boxShadow: "-4px -34px 0px 1px var(--token-219f5dfb-8273-458b-b226-261a14316de6, rgb(5, 5, 5))"
                },
                variants: { rivrDZ8U8: { borderTopLeftRadius: 32 } }
              })
            })
          ]
        })
      })
    })
  });
});
var css9 = [
  "@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }",
  ".framer-iy5nr.framer-ihhvwt, .framer-iy5nr .framer-ihhvwt { display: block; }",
  ".framer-iy5nr.framer-19k1gfw { align-content: center; align-items: center; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: min-content; }",
  ".framer-iy5nr .framer-atpdc4 { -webkit-user-select: none; aspect-ratio: 1 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 24px); left: -24px; overflow: visible; pointer-events: none; position: absolute; top: 0px; user-select: none; width: 24px; z-index: 1; }",
  ".framer-iy5nr .framer-g0n97j { bottom: -24px; flex: none; left: -24px; overflow: hidden; position: absolute; right: 0px; top: 0px; will-change: var(--framer-will-change-override, transform); z-index: -1; }",
  ".framer-iy5nr .framer-1kq2069 { align-content: center; align-items: center; align-self: stretch; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: 50px; justify-content: flex-start; overflow: hidden; padding: 8px; position: relative; width: auto; will-change: var(--framer-will-change-override, transform); }",
  ".framer-iy5nr .framer-pdg500 { align-content: center; align-items: center; cursor: pointer; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 60px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 100%; z-index: 0; }",
  ".framer-iy5nr .framer-13ysulw { -webkit-user-select: none; align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; user-select: none; width: min-content; }",
  ".framer-iy5nr .framer-1du4qq9 { aspect-ratio: 1 / 1; flex: none; gap: 10px; height: var(--framer-aspect-ratio-supported, 34px); overflow: hidden; position: relative; width: 34px; will-change: var(--framer-will-change-override, transform); }",
  ".framer-iy5nr .framer-17gogy { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: min-content; }",
  ".framer-iy5nr .framer-2trp4w, .framer-iy5nr .framer-17177wc { flex: none; height: auto; position: relative; white-space: pre; width: auto; }",
  ".framer-iy5nr .framer-n78psa-container, .framer-iy5nr .framer-g8ap1x-container, .framer-iy5nr .framer-1g0p51l-container, .framer-iy5nr .framer-nwei91-container, .framer-iy5nr .framer-x5zhyy-container, .framer-iy5nr .framer-1r45727-container { flex: none; height: auto; position: relative; width: auto; }",
  ".framer-iy5nr .framer-jgnyw5 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: space-between; overflow: visible; padding: 0px; position: relative; width: 100%; z-index: 1; }",
  ".framer-iy5nr .framer-1ho1ocw { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 4px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: min-content; z-index: 1; }",
  ".framer-iy5nr .framer-ssn41o { -webkit-user-select: none; aspect-ratio: 1 / 1; flex: none; height: var(--framer-aspect-ratio-supported, 24px); overflow: visible; pointer-events: none; position: absolute; right: -24px; top: 0px; user-select: none; width: 24px; z-index: 0; }",
  ".framer-iy5nr .framer-1wtviby { bottom: -24px; flex: none; left: 0px; overflow: hidden; position: absolute; right: -24px; top: 0px; will-change: var(--framer-will-change-override, transform); z-index: -1; }",
  ".framer-iy5nr.framer-v-11hx9hj .framer-atpdc4 { height: var(--framer-aspect-ratio-supported, 48px); left: -48px; width: 48px; }",
  ".framer-iy5nr.framer-v-11hx9hj .framer-1kq2069 { height: min-content; padding: 12px; }",
  ".framer-iy5nr.framer-v-11hx9hj .framer-pdg500 { cursor: default; order: 0; }",
  ".framer-iy5nr.framer-v-11hx9hj .framer-jgnyw5 { order: 1; }",
  ".framer-iy5nr.framer-v-11hx9hj .framer-ssn41o { height: var(--framer-aspect-ratio-supported, 48px); right: -48px; width: 48px; }"
];
var FramerCEvcHmoNy = withCSS9(Component9, css9, "framer-iy5nr");
var CEvcHmoNy_default = FramerCEvcHmoNy;
FramerCEvcHmoNy.displayName = "Dynamic Info";
FramerCEvcHmoNy.defaultProps = { height: 50, width: 234.5 };
addPropertyControls10(FramerCEvcHmoNy, {
  variant: {
    options: ["q1TXZWnrQ", "rivrDZ8U8"],
    optionTitles: ["Dynamic Info", "Menu S Open"],
    title: "Variant",
    type: ControlType10.Enum
  },
  EEceuVpki: {
    __defaultAssetReference: "data:framer/asset-reference,mNzl4z6a01cebukTTLU0FRnswRI.jpg?originalFilename=photo-1651684215020-f7a5b6610f23%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixid%3DM3wxMzc5NjJ8MHwxfHNlYXJjaHwxMTJ8fFBlcnNvbnxlbnwwfHx8fDE3NTU3Nzg4ODh8MA%26ixlib%3Drb-4.1.jpg&preferredSize=auto",
    __vekterDefault: {
      alt: "a man smiling for the camera",
      assetReference: "data:framer/asset-reference,mNzl4z6a01cebukTTLU0FRnswRI.jpg?originalFilename=photo-1651684215020-f7a5b6610f23%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixid%3DM3wxMzc5NjJ8MHwxfHNlYXJjaHwxMTJ8fFBlcnNvbnxlbnwwfHx8fDE3NTU3Nzg4ODh8MA%26ixlib%3Drb-4.1.jpg&preferredSize=auto"
    },
    title: "Image",
    type: ControlType10.ResponsiveImage
  },
  ITfvleUbC: {
    defaultValue: "James Doe",
    displayTextArea: false,
    title: "Name",
    type: ControlType10.String
  },
  Erp8Dfh2h: {
    defaultValue: "Designer",
    displayTextArea: false,
    title: "Info",
    type: ControlType10.String
  },
  lb23bGA1S: { title: "Click", type: ControlType10.EventHandler },
  MquaEAzjp: AvialabilityBadgeControls?.["variant"] && {
    ...AvialabilityBadgeControls["variant"],
    defaultValue: "zt94Kgoc1",
    description: void 0,
    hidden: void 0,
    title: "Availability"
  }
});
var variationAxes2 = [
  { defaultValue: 14, maxValue: 32, minValue: 14, name: "Optical size", tag: "opsz" },
  { defaultValue: 400, maxValue: 900, minValue: 100, name: "Weight", tag: "wght" }
];
addFonts4(
  FramerCEvcHmoNy,
  [
    {
      explicitInter: true,
      fonts: [
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F",
          url: "https://framerusercontent.com/assets/mYcqTSergLb16PdbJJQMl9ebYm4.woff2",
          variationAxes: variationAxes2,
          weight: "400"
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116",
          url: "https://framerusercontent.com/assets/ZRl8AlxwsX1m7xS1eJCiSPbztg.woff2",
          variationAxes: variationAxes2,
          weight: "400"
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange: "U+1F00-1FFF",
          url: "https://framerusercontent.com/assets/nhSQpBRqFmXNUBY2p5SENQ8NplQ.woff2",
          variationAxes: variationAxes2,
          weight: "400"
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange: "U+0370-03FF",
          url: "https://framerusercontent.com/assets/DYHjxG0qXjopUuruoacfl5SA.woff2",
          variationAxes: variationAxes2,
          weight: "400"
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF",
          url: "https://framerusercontent.com/assets/s7NH6sl7w4NU984r5hcmo1tPSYo.woff2",
          variationAxes: variationAxes2,
          weight: "400"
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
          url: "https://framerusercontent.com/assets/7lw0VWkeXrGYJT05oB3DsFy8BaY.woff2",
          variationAxes: variationAxes2,
          weight: "400"
        },
        {
          family: "Inter",
          source: "framer",
          style: "normal",
          unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB",
          url: "https://framerusercontent.com/assets/wx5nfqEgOXnxuFaxB0Mn9OhmcZA.woff2",
          variationAxes: variationAxes2,
          weight: "400"
        },
        {
          family: "Inter Display",
          source: "framer",
          style: "normal",
          unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F",
          url: "https://framerusercontent.com/assets/ePuN3mCjzajIHnyCdvKBFiZkyY0.woff2",
          weight: "500"
        },
        {
          family: "Inter Display",
          source: "framer",
          style: "normal",
          unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116",
          url: "https://framerusercontent.com/assets/V3j1L0o5vPFKe26Sw4HcpXCfHo.woff2",
          weight: "500"
        },
        {
          family: "Inter Display",
          source: "framer",
          style: "normal",
          unicodeRange: "U+1F00-1FFF",
          url: "https://framerusercontent.com/assets/F3kdpd2N0cToWV5huaZjjgM.woff2",
          weight: "500"
        },
        {
          family: "Inter Display",
          source: "framer",
          style: "normal",
          unicodeRange: "U+0370-03FF",
          url: "https://framerusercontent.com/assets/0iDmxkizU9goZoclqIqsV5rvETU.woff2",
          weight: "500"
        },
        {
          family: "Inter Display",
          source: "framer",
          style: "normal",
          unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF",
          url: "https://framerusercontent.com/assets/r0mv3NegmA0akcQsNFotG32Las.woff2",
          weight: "500"
        },
        {
          family: "Inter Display",
          source: "framer",
          style: "normal",
          unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
          url: "https://framerusercontent.com/assets/iwWTDc49ENF2tCHbqlNARXw6Ug.woff2",
          weight: "500"
        },
        {
          family: "Inter Display",
          source: "framer",
          style: "normal",
          unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB",
          url: "https://framerusercontent.com/assets/Ii21jnSJkulBKsHHXKlapi7fv9w.woff2",
          weight: "500"
        }
      ]
    },
    ...TimeDateFonts,
    ...SocialLinkFonts,
    ...AvialabilityBadgeFonts
  ],
  { supportsExplicitInterCodegen: true }
);
var __FramerMetadata__ = {
  exports: {
    default: {
      type: "reactComponent",
      name: "FramerCEvcHmoNy",
      slots: [],
      annotations: {
        framerContractVersion: "1",
        framerCanvasComponentVariantDetails: '{"propertyName":"variant","data":{"default":{"layout":["auto","auto"]},"rivrDZ8U8":{"layout":["auto","auto"]}}}',
        framerVariables: '{"EEceuVpki":"image","ITfvleUbC":"name1","Erp8Dfh2h":"info","lb23bGA1S":"click","MquaEAzjp":"availability"}',
        framerIntrinsicHeight: "50",
        framerColorSyntax: "true",
        framerIntrinsicWidth: "234.5",
        framerAutoSizeImages: "true",
        framerDisplayContentsDiv: "false",
        framerImmutableVariables: "true",
        framerComponentViewportWidth: "true"
      }
    },
    Props: { type: "tsType", annotations: { framerContractVersion: "1" } },
    __FramerMetadata__: { type: "variable" }
  }
};
import { MotionConfig as UserMotionConfig } from "unframer";
import { jsx as renderElement } from "react/jsx-runtime";
function FreeUIOriginal(props) {
  return renderElement(UserMotionConfig, { reducedMotion: "user", children: renderElement(CEvcHmoNy_default, props) });
}

export {
  __FramerMetadata__,
  FreeUIOriginal as default
};
