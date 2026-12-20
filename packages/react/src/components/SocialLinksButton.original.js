// Framer component supplied for FreeUI: https://framer.com/m/Social-Links-Button-bJAemC.js@7b7hjgo7lXcsSR4KVyCb

// archive:https://framerusercontent.com/modules/GcypVPIJOkxhRqW2Mx8h/7b7hjgo7lXcsSR4KVyCb/Tq6CKxbw3.js
import { jsx as _jsx9, jsxs as _jsxs2 } from "react/jsx-runtime";
import {
  addFonts as addFonts2,
  addPropertyControls as addPropertyControls9,
  ComponentViewportProvider,
  ControlType as ControlType9,
  cx as cx9,
  forwardLoader,
  getFonts,
  RichText as RichText2,
  SmartComponentScopedContainer,
  useActiveVariantCallback as useActiveVariantCallback2,
  useComponentViewport as useComponentViewport2,
  useLocaleInfo as useLocaleInfo2,
  useVariantState as useVariantState2,
  withCSSOriginal as withCSS9,
  withFX as withFX2,
  withOptimizedAppearEffect
} from "unframer";
import { LayoutGroup as LayoutGroup2, motion as motion9, MotionConfigContext as MotionConfigContext2 } from "unframer";
import * as React9 from "react";
import { useRef as useRef3 } from "react";

// archive:https://framerusercontent.com/modules/4ooU4Crqef01E8uSwlgb/KLdaB3z6n8HWN7SCvqU4/Mw5uJ99Co.js
import { jsx as _jsx } from "react/jsx-runtime";
import { addPropertyControls, ControlType, cx, motion, useSVGTemplate, withCSSOriginal as withCSS } from "unframer";
import * as React from "react";
import { forwardRef as forwardRef2 } from "react";
var mask = "var(--framer-icon-mask)";
var Base = /* @__PURE__ */ forwardRef2(function(props, ref) {
  return /* @__PURE__ */ _jsx("svg", { ...props, ref, children: props.children });
});
var MotionSVG = motion.create(Base);
var SVG = /* @__PURE__ */ forwardRef2((props, ref) => {
  const { animated, layoutId, children, ...rest } = props;
  return animated ? /* @__PURE__ */ _jsx(MotionSVG, { ...rest, layoutId, ref, children }) : /* @__PURE__ */ _jsx("svg", { ...rest, ref, children });
});
var svg = '<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 20 0.008 C 20 0.008 19.3 2.108 18 3.408 C 19.6 13.408 8.6 20.708 0 15.008 C 2.2 15.108 4.4 14.408 6 13.008 C 1 11.508 -1.5 5.608 1 1.008 C 3.2 3.608 6.6 5.108 10 5.008 C 9.1 0.808 14 -1.592 17 1.208 C 18.1 1.208 20 0.008 20 0.008 Z" fill="transparent" height="17.0080247478818px" id="TRbx1I8YU" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--js9iwy, 2)" stroke="var(--1m973uw, rgb(0,0,0))" transform="translate(2 3.992)" width="20px"/></svg>';
var getProps = ({ color, height, id, width, width1, ...props }) => {
  return {
    ...props,
    JEeZYcamG: width1 ?? props.JEeZYcamG ?? 2,
    P_DcoRcrY: color ?? props.P_DcoRcrY ?? "rgb(0, 0, 0)"
  };
};
var Component = /* @__PURE__ */ React.forwardRef(function(props, ref) {
  const { style, className, layoutId, variant, P_DcoRcrY, JEeZYcamG, ...restProps } = getProps(props);
  const href = useSVGTemplate("2322855479", svg);
  return /* @__PURE__ */ _jsx(SVG, {
    ...restProps,
    className: cx("framer-h6YOo", className),
    layoutId,
    ref,
    role: "presentation",
    style: { "--1m973uw": P_DcoRcrY, "--js9iwy": JEeZYcamG, ...style },
    viewBox: "0 0 24 24",
    children: /* @__PURE__ */ _jsx("use", { href })
  });
});
var css = [
  `.framer-h6YOo { -webkit-mask: ${mask}; aspect-ratio: 1; display: block; mask: ${mask}; width: 24px; }`
];
var Icon = withCSS(Component, css, "framer-h6YOo");
Icon.displayName = "Twitter";
var Mw5uJ99Co_default = Icon;
addPropertyControls(Icon, {
  P_DcoRcrY: {
    defaultValue: "rgb(0, 0, 0)",
    hidden: false,
    title: "Color",
    type: ControlType.Color
  },
  JEeZYcamG: {
    defaultValue: 2,
    displayStepper: true,
    hidden: false,
    max: 16,
    min: 1,
    title: "Width",
    type: ControlType.Number
  }
});

// archive:https://framerusercontent.com/modules/h0UMtteEHUbzhO5AlgHh/8gsmYUqbM7O5TNJntvDm/gus3tKLgy.js
import { jsx as _jsx2 } from "react/jsx-runtime";
import { addPropertyControls as addPropertyControls2, ControlType as ControlType2, cx as cx2, motion as motion2, useSVGTemplate as useSVGTemplate2, withCSSOriginal as withCSS2 } from "unframer";
import * as React2 from "react";
import { forwardRef as forwardRef4 } from "react";
var mask2 = "var(--framer-icon-mask)";
var Base2 = /* @__PURE__ */ forwardRef4(function(props, ref) {
  return /* @__PURE__ */ _jsx2("svg", { ...props, ref, children: props.children });
});
var MotionSVG2 = motion2.create(Base2);
var SVG2 = /* @__PURE__ */ forwardRef4((props, ref) => {
  const { animated, layoutId, children, ...rest } = props;
  return animated ? /* @__PURE__ */ _jsx2(MotionSVG2, { ...rest, layoutId, ref, children }) : /* @__PURE__ */ _jsx2("svg", { ...rest, ref, children });
});
var svg2 = '<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 20 14 C 20 15.105 19.105 16 18 16 L 4.828 16 C 4.298 16 3.789 16.211 3.414 16.586 L 1.212 18.788 C 1.009 18.991 0.704 19.052 0.438 18.942 C 0.173 18.832 0 18.573 0 18.286 L 0 2 C 0 0.895 0.895 0 2 0 L 18 0 C 19.105 0 20 0.895 20 2 Z" fill="transparent" height="18.995929119583725px" id="PG5kOY_Bz" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--js9iwy, 2)" stroke="var(--1m973uw, rgb(0,0,0))" transform="translate(2 3)" width="20px"/><path d="M 0 0 L 10 0" fill="transparent" height="1px" id="uUQCgXdjY" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--js9iwy, 2)" stroke="var(--1m973uw, rgb(0,0,0))" transform="translate(7 11)" width="10px"/><path d="M 0 0 L 6 0" fill="transparent" height="1px" id="KDwsZ87oh" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--js9iwy, 2)" stroke="var(--1m973uw, rgb(0,0,0))" transform="translate(7 15)" width="6px"/><path d="M 0 0 L 8 0" fill="transparent" height="1px" id="Iw9fO409s" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--js9iwy, 2)" stroke="var(--1m973uw, rgb(0,0,0))" transform="translate(7 7)" width="8px"/></svg>';
var getProps2 = ({ color, height, id, width, width1, ...props }) => {
  return {
    ...props,
    JEeZYcamG: width1 ?? props.JEeZYcamG ?? 2,
    P_DcoRcrY: color ?? props.P_DcoRcrY ?? "rgb(0, 0, 0)"
  };
};
var Component2 = /* @__PURE__ */ React2.forwardRef(function(props, ref) {
  const { style, className, layoutId, variant, P_DcoRcrY, JEeZYcamG, ...restProps } = getProps2(props);
  const href = useSVGTemplate2("1165334554", svg2);
  return /* @__PURE__ */ _jsx2(SVG2, {
    ...restProps,
    className: cx2("framer-SZCIX", className),
    layoutId,
    ref,
    role: "presentation",
    style: { "--1m973uw": P_DcoRcrY, "--js9iwy": JEeZYcamG, ...style },
    viewBox: "0 0 24 24",
    children: /* @__PURE__ */ _jsx2("use", { href })
  });
});
var css2 = [
  `.framer-SZCIX { -webkit-mask: ${mask2}; aspect-ratio: 1; display: block; mask: ${mask2}; width: 24px; }`
];
var Icon2 = withCSS2(Component2, css2, "framer-SZCIX");
Icon2.displayName = "Message Square Text";
var gus3tKLgy_default = Icon2;
addPropertyControls2(Icon2, {
  P_DcoRcrY: {
    defaultValue: "rgb(0, 0, 0)",
    hidden: false,
    title: "Color",
    type: ControlType2.Color
  },
  JEeZYcamG: {
    defaultValue: 2,
    displayStepper: true,
    hidden: false,
    max: 16,
    min: 1,
    title: "Width",
    type: ControlType2.Number
  }
});

// archive:https://framerusercontent.com/modules/h3DEZhhfkpXKEZZ1xqBI/nIBU3PcGJ9EAuPjoYCPQ/VQXkl2r1q.js
import { jsx as _jsx3 } from "react/jsx-runtime";
import { addPropertyControls as addPropertyControls3, ControlType as ControlType3, cx as cx3, motion as motion3, useSVGTemplate as useSVGTemplate3, withCSSOriginal as withCSS3 } from "unframer";
import * as React3 from "react";
import { forwardRef as forwardRef6 } from "react";
var mask3 = "var(--framer-icon-mask)";
var Base3 = /* @__PURE__ */ forwardRef6(function(props, ref) {
  return /* @__PURE__ */ _jsx3("svg", { ...props, ref, children: props.children });
});
var MotionSVG3 = motion3.create(Base3);
var SVG3 = /* @__PURE__ */ forwardRef6((props, ref) => {
  const { animated, layoutId, children, ...rest } = props;
  return animated ? /* @__PURE__ */ _jsx3(MotionSVG3, { ...rest, layoutId, ref, children }) : /* @__PURE__ */ _jsx3("svg", { ...rest, ref, children });
});
var svg3 = '<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 20 0 L 11.009 5.727 C 10.388 6.088 9.621 6.088 9 5.727 L 0 0" fill="transparent" height="5.997555074597631px" id="YxJGPvMN5" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--js9iwy, 2)" stroke="var(--1m973uw, rgb(0,0,0))" transform="translate(2 7)" width="20px"/><path d="M 2 16 C 0.895 16 0 15.105 0 14 L 0 2 C 0 0.895 0.895 0 2 0 L 18 0 C 19.105 0 20 0.895 20 2 L 20 14 C 20 15.105 19.105 16 18 16 Z" fill="transparent" height="16px" id="LPBzBUi6X" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--js9iwy, 2)" stroke="var(--1m973uw, rgb(0,0,0))" transform="translate(2 4)" width="20px"/></svg>';
var getProps3 = ({ color, height, id, width, width1, ...props }) => {
  return {
    ...props,
    JEeZYcamG: width1 ?? props.JEeZYcamG ?? 2,
    P_DcoRcrY: color ?? props.P_DcoRcrY ?? "rgb(0, 0, 0)"
  };
};
var Component3 = /* @__PURE__ */ React3.forwardRef(function(props, ref) {
  const { style, className, layoutId, variant, P_DcoRcrY, JEeZYcamG, ...restProps } = getProps3(props);
  const href = useSVGTemplate3("4162409723", svg3);
  return /* @__PURE__ */ _jsx3(SVG3, {
    ...restProps,
    className: cx3("framer-bNwvq", className),
    layoutId,
    ref,
    role: "presentation",
    style: { "--1m973uw": P_DcoRcrY, "--js9iwy": JEeZYcamG, ...style },
    viewBox: "0 0 24 24",
    children: /* @__PURE__ */ _jsx3("use", { href })
  });
});
var css3 = [
  `.framer-bNwvq { -webkit-mask: ${mask3}; aspect-ratio: 1; display: block; mask: ${mask3}; width: 24px; }`
];
var Icon3 = withCSS3(Component3, css3, "framer-bNwvq");
Icon3.displayName = "Mail";
var VQXkl2r1q_default = Icon3;
addPropertyControls3(Icon3, {
  P_DcoRcrY: {
    defaultValue: "rgb(0, 0, 0)",
    hidden: false,
    title: "Color",
    type: ControlType3.Color
  },
  JEeZYcamG: {
    defaultValue: 2,
    displayStepper: true,
    hidden: false,
    max: 16,
    min: 1,
    title: "Width",
    type: ControlType3.Number
  }
});

// archive:https://framerusercontent.com/modules/JOU2myyhghYbuCaIQ6bM/Cs2wiwoG1FDyIYJNxhIw/Ztg2OBemZ.js
import { jsx as _jsx4 } from "react/jsx-runtime";
import { addPropertyControls as addPropertyControls4, ControlType as ControlType4, cx as cx4, motion as motion4, useSVGTemplate as useSVGTemplate4, withCSSOriginal as withCSS4 } from "unframer";
import * as React4 from "react";
import { forwardRef as forwardRef8 } from "react";
var mask4 = "var(--framer-icon-mask)";
var Base4 = /* @__PURE__ */ forwardRef8(function(props, ref) {
  return /* @__PURE__ */ _jsx4("svg", { ...props, ref, children: props.children });
});
var MotionSVG4 = motion4.create(Base4);
var SVG4 = /* @__PURE__ */ forwardRef8((props, ref) => {
  const { animated, layoutId, children, ...rest } = props;
  return animated ? /* @__PURE__ */ _jsx4(MotionSVG4, { ...rest, layoutId, ref, children }) : /* @__PURE__ */ _jsx4("svg", { ...rest, ref, children });
});
var svg4 = '<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 11.832 14.568 C 12.257 14.763 12.761 14.637 13.045 14.265 L 13.4 13.8 C 13.778 13.296 14.37 13 15 13 L 18 13 C 19.105 13 20 13.895 20 15 L 20 18 C 20 19.105 19.105 20 18 20 C 8.059 20 0 11.941 0 2 C 0 0.895 0.895 0 2 0 L 5 0 C 6.105 0 7 0.895 7 2 L 7 5 C 7 5.63 6.704 6.222 6.2 6.6 L 5.732 6.951 C 5.353 7.24 5.231 7.756 5.44 8.184 C 6.807 10.96 9.054 13.205 11.832 14.568" fill="transparent" height="20px" id="QeBbBscVf" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--js9iwy, 2)" stroke="var(--1m973uw, rgb(0,0,0))" transform="translate(2 2)" width="20px"/></svg>';
var getProps4 = ({ color, height, id, width, width1, ...props }) => {
  return {
    ...props,
    JEeZYcamG: width1 ?? props.JEeZYcamG ?? 2,
    P_DcoRcrY: color ?? props.P_DcoRcrY ?? "rgb(0, 0, 0)"
  };
};
var Component4 = /* @__PURE__ */ React4.forwardRef(function(props, ref) {
  const { style, className, layoutId, variant, P_DcoRcrY, JEeZYcamG, ...restProps } = getProps4(props);
  const href = useSVGTemplate4("3459148117", svg4);
  return /* @__PURE__ */ _jsx4(SVG4, {
    ...restProps,
    className: cx4("framer-ae6BA", className),
    layoutId,
    ref,
    role: "presentation",
    style: { "--1m973uw": P_DcoRcrY, "--js9iwy": JEeZYcamG, ...style },
    viewBox: "0 0 24 24",
    children: /* @__PURE__ */ _jsx4("use", { href })
  });
});
var css4 = [
  `.framer-ae6BA { -webkit-mask: ${mask4}; aspect-ratio: 1; display: block; mask: ${mask4}; width: 24px; }`
];
var Icon4 = withCSS4(Component4, css4, "framer-ae6BA");
Icon4.displayName = "Phone";
var Ztg2OBemZ_default = Icon4;
addPropertyControls4(Icon4, {
  P_DcoRcrY: {
    defaultValue: "rgb(0, 0, 0)",
    hidden: false,
    title: "Color",
    type: ControlType4.Color
  },
  JEeZYcamG: {
    defaultValue: 2,
    displayStepper: true,
    hidden: false,
    max: 16,
    min: 1,
    title: "Width",
    type: ControlType4.Number
  }
});

// archive:https://framerusercontent.com/modules/MatTltl54L7WHNXwSZ0c/tqevvT2hO3o1AMLi2ckU/SP4n0DCbm.js
import { jsx as _jsx5 } from "react/jsx-runtime";
import { addPropertyControls as addPropertyControls5, ControlType as ControlType5, cx as cx5, motion as motion5, useSVGTemplate as useSVGTemplate5, withCSSOriginal as withCSS5 } from "unframer";
import * as React5 from "react";
import { forwardRef as forwardRef10 } from "react";
var mask5 = "var(--framer-icon-mask)";
var Base5 = /* @__PURE__ */ forwardRef10(function(props, ref) {
  return /* @__PURE__ */ _jsx5("svg", { ...props, ref, children: props.children });
});
var MotionSVG5 = motion5.create(Base5);
var SVG5 = /* @__PURE__ */ forwardRef10((props, ref) => {
  const { animated, layoutId, children, ...rest } = props;
  return animated ? /* @__PURE__ */ _jsx5(MotionSVG5, { ...rest, layoutId, ref, children }) : /* @__PURE__ */ _jsx5("svg", { ...rest, ref, children });
});
var svg5 = '<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 5 20 C 2.239 20 0 17.761 0 15 L 0 5 C 0 2.239 2.239 0 5 0 L 15 0 C 17.761 0 20 2.239 20 5 L 20 15 C 20 17.761 17.761 20 15 20 Z" fill="transparent" height="20px" id="WelWVC4aK" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--js9iwy, 2)" stroke="var(--1m973uw, rgb(0,0,0))" transform="translate(2 2)" width="20px"/><path d="M 7.957 3.413 C 8.21 5.12 7.34 6.797 5.798 7.573 C 4.257 8.349 2.392 8.049 1.172 6.829 C -0.049 5.608 -0.349 3.743 0.427 2.202 C 1.203 0.66 2.88 -0.21 4.587 0.043 C 6.33 0.302 7.698 1.67 7.957 3.413 Z" fill="transparent" height="8.000294809864354px" id="Y7WvVc7GI" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--js9iwy, 2)" stroke="var(--1m973uw, rgb(0,0,0))" transform="translate(8.043 7.957)" width="8.000294809864354px"/><path d="M 0 0 L 0.01 0" fill="transparent" height="1px" id="NoAMnmRyg" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--js9iwy, 2)" stroke="var(--1m973uw, rgb(0,0,0))" transform="translate(17.5 6.5)" width="1px"/></svg>';
var getProps5 = ({ color, height, id, width, width1, ...props }) => {
  return {
    ...props,
    JEeZYcamG: width1 ?? props.JEeZYcamG ?? 2,
    P_DcoRcrY: color ?? props.P_DcoRcrY ?? "rgb(0, 0, 0)"
  };
};
var Component5 = /* @__PURE__ */ React5.forwardRef(function(props, ref) {
  const { style, className, layoutId, variant, P_DcoRcrY, JEeZYcamG, ...restProps } = getProps5(props);
  const href = useSVGTemplate5("2988937525", svg5);
  return /* @__PURE__ */ _jsx5(SVG5, {
    ...restProps,
    className: cx5("framer-Tu4V5", className),
    layoutId,
    ref,
    role: "presentation",
    style: { "--1m973uw": P_DcoRcrY, "--js9iwy": JEeZYcamG, ...style },
    viewBox: "0 0 24 24",
    children: /* @__PURE__ */ _jsx5("use", { href })
  });
});
var css5 = [
  `.framer-Tu4V5 { -webkit-mask: ${mask5}; aspect-ratio: 1; display: block; mask: ${mask5}; width: 24px; }`
];
var Icon5 = withCSS5(Component5, css5, "framer-Tu4V5");
Icon5.displayName = "Instagram";
var SP4n0DCbm_default = Icon5;
addPropertyControls5(Icon5, {
  P_DcoRcrY: {
    defaultValue: "rgb(0, 0, 0)",
    hidden: false,
    title: "Color",
    type: ControlType5.Color
  },
  JEeZYcamG: {
    defaultValue: 2,
    displayStepper: true,
    hidden: false,
    max: 16,
    min: 1,
    title: "Width",
    type: ControlType5.Number
  }
});

// archive:https://framerusercontent.com/modules/N337XogaeeiHiht2ZN9f/pwB48zFyU8FvNKh5lIfY/ZodASoCsI.js
import { jsx as _jsx6 } from "react/jsx-runtime";
import { addPropertyControls as addPropertyControls6, ControlType as ControlType6, cx as cx6, motion as motion6, useSVGTemplate as useSVGTemplate6, withCSSOriginal as withCSS6 } from "unframer";
import * as React6 from "react";
import { forwardRef as forwardRef12 } from "react";
var mask6 = "var(--framer-icon-mask)";
var Base6 = /* @__PURE__ */ forwardRef12(function(props, ref) {
  return /* @__PURE__ */ _jsx6("svg", { ...props, ref, children: props.children });
});
var MotionSVG6 = motion6.create(Base6);
var SVG6 = /* @__PURE__ */ forwardRef12((props, ref) => {
  const { animated, layoutId, children, ...rest } = props;
  return animated ? /* @__PURE__ */ _jsx6(MotionSVG6, { ...rest, layoutId, ref, children }) : /* @__PURE__ */ _jsx6("svg", { ...rest, ref, children });
});
var svg6 = '<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 0 0 L 6 6 L 12 0" fill="transparent" height="6px" id="HLE2KBXxw" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--js9iwy, 2)" stroke="var(--1m973uw, rgb(0,0,0))" transform="translate(6 9)" width="12px"/></svg>';
var getProps6 = ({ color, height, id, width, width1, ...props }) => {
  return {
    ...props,
    JEeZYcamG: width1 ?? props.JEeZYcamG ?? 2,
    P_DcoRcrY: color ?? props.P_DcoRcrY ?? "rgb(0, 0, 0)"
  };
};
var Component6 = /* @__PURE__ */ React6.forwardRef(function(props, ref) {
  const { style, className, layoutId, variant, P_DcoRcrY, JEeZYcamG, ...restProps } = getProps6(props);
  const href = useSVGTemplate6("4024583230", svg6);
  return /* @__PURE__ */ _jsx6(SVG6, {
    ...restProps,
    className: cx6("framer-rjFuH", className),
    layoutId,
    ref,
    role: "presentation",
    style: { "--1m973uw": P_DcoRcrY, "--js9iwy": JEeZYcamG, ...style },
    viewBox: "0 0 24 24",
    children: /* @__PURE__ */ _jsx6("use", { href })
  });
});
var css6 = [
  `.framer-rjFuH { -webkit-mask: ${mask6}; aspect-ratio: 1; display: block; mask: ${mask6}; width: 24px; }`
];
var Icon6 = withCSS6(Component6, css6, "framer-rjFuH");
Icon6.displayName = "Chevron Down";
var ZodASoCsI_default = Icon6;
addPropertyControls6(Icon6, {
  P_DcoRcrY: {
    defaultValue: "rgb(0, 0, 0)",
    hidden: false,
    title: "Color",
    type: ControlType6.Color
  },
  JEeZYcamG: {
    defaultValue: 2,
    displayStepper: true,
    hidden: false,
    max: 16,
    min: 1,
    title: "Width",
    type: ControlType6.Number
  }
});

// archive:https://framerusercontent.com/modules/oCovCUC9y8rT9gCHoIIq/kAGLOuppbYKEH63JU6U8/BNIOVLxW7.js
import { jsx as _jsx7 } from "react/jsx-runtime";
import { addPropertyControls as addPropertyControls7, ControlType as ControlType7, cx as cx7, motion as motion7, useSVGTemplate as useSVGTemplate7, withCSSOriginal as withCSS7 } from "unframer";
import * as React7 from "react";
import { forwardRef as forwardRef14 } from "react";
var mask7 = "var(--framer-icon-mask)";
var Base7 = /* @__PURE__ */ forwardRef14(function(props, ref) {
  return /* @__PURE__ */ _jsx7("svg", { ...props, ref, children: props.children });
});
var MotionSVG7 = motion7.create(Base7);
var SVG7 = /* @__PURE__ */ forwardRef14((props, ref) => {
  const { animated, layoutId, children, ...rest } = props;
  return animated ? /* @__PURE__ */ _jsx7(MotionSVG7, { ...rest, layoutId, ref, children }) : /* @__PURE__ */ _jsx7("svg", { ...rest, ref, children });
});
var svg7 = '<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 0 14 L 0 7 L 14 7 L 14 0 L 0 0 L 14 14 L 7 14 M 0 14 L 7 21 L 7 14 M 0 14 L 7 14" fill="transparent" height="21px" id="iZyDPAMQV" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--js9iwy, 2)" stroke="var(--1m973uw, rgb(0,0,0))" transform="translate(5 2)" width="14px"/></svg>';
var getProps7 = ({ color, height, id, width, width1, ...props }) => {
  return {
    ...props,
    JEeZYcamG: width1 ?? props.JEeZYcamG ?? 2,
    P_DcoRcrY: color ?? props.P_DcoRcrY ?? "rgb(0, 0, 0)"
  };
};
var Component7 = /* @__PURE__ */ React7.forwardRef(function(props, ref) {
  const { style, className, layoutId, variant, P_DcoRcrY, JEeZYcamG, ...restProps } = getProps7(props);
  const href = useSVGTemplate7("3567424527", svg7);
  return /* @__PURE__ */ _jsx7(SVG7, {
    ...restProps,
    className: cx7("framer-C7BiO", className),
    layoutId,
    ref,
    role: "presentation",
    style: { "--1m973uw": P_DcoRcrY, "--js9iwy": JEeZYcamG, ...style },
    viewBox: "0 0 24 24",
    children: /* @__PURE__ */ _jsx7("use", { href })
  });
});
var css7 = [
  `.framer-C7BiO { -webkit-mask: ${mask7}; aspect-ratio: 1; display: block; mask: ${mask7}; width: 24px; }`
];
var Icon7 = withCSS7(Component7, css7, "framer-C7BiO");
Icon7.displayName = "Framer";
var BNIOVLxW7_default = Icon7;
addPropertyControls7(Icon7, {
  P_DcoRcrY: {
    defaultValue: "rgb(0, 0, 0)",
    hidden: false,
    title: "Color",
    type: ControlType7.Color
  },
  JEeZYcamG: {
    defaultValue: 2,
    displayStepper: true,
    hidden: false,
    max: 16,
    min: 1,
    title: "Width",
    type: ControlType7.Number
  }
});

// archive:https://framerusercontent.com/modules/xU2bptyl46WVQJOcgX2W/51jvEhlpJXFc2Q6WF15a/aXMAJ8Tqz.js
import { jsx as _jsx8, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import {
  addFonts,
  addPropertyControls as addPropertyControls8,
  ControlType as ControlType8,
  cx as cx8,
  Floating,
  Instance,
  Link,
  RichText,
  useActiveVariantCallback,
  useComponentViewport,
  useLocaleInfo,
  useOverlayState,
  useVariantState,
  withCSSOriginal as withCSS8,
  withFX
} from "unframer";
import { AnimatePresence, LayoutGroup, motion as motion8, MotionConfigContext } from "unframer";
import * as React8 from "react";
import { useRef as useRef2 } from "react";
var MotionDivWithFX = withFX(motion8.div);
var enabledGestures = { EzuANXd_w: { hover: true } };
var serializationHash = "framer-YvUEk";
var variantClassNames = { EzuANXd_w: "framer-v-45e4xw" };
function addPropertyOverrides(overrides, ...variants) {
  const nextOverrides = {};
  variants?.forEach((variant) => variant && Object.assign(nextOverrides, overrides[variant]));
  return nextOverrides;
}
var transition1 = { bounce: 0.3, delay: 0, duration: 0.3, type: "spring" };
var animation = {
  opacity: 1,
  rotate: 0,
  rotateX: 0,
  rotateY: 0,
  scale: 1.12,
  skewX: 0,
  skewY: 0,
  transition: transition1,
  y: -3
};
var Transition = ({ value, children }) => {
  const config = React8.useContext(MotionConfigContext);
  const transition = value ?? config.transition;
  const contextValue = React8.useMemo(
    () => ({ ...config, transition }),
    [JSON.stringify(transition)]
  );
  return /* @__PURE__ */ _jsx8(MotionConfigContext.Provider, {
    value: contextValue,
    children
  });
};
var transition2 = { bounce: 0.2, delay: 0, duration: 0.25, type: "spring" };
var animation1 = {
  opacity: 0,
  rotate: 0,
  rotateX: 0,
  rotateY: 0,
  scale: 0.9,
  skewX: 0,
  skewY: 0,
  transition: transition2,
  x: 0,
  y: 6
};
var animation2 = {
  opacity: 1,
  rotate: 0,
  rotateX: 0,
  rotateY: 0,
  scale: 1,
  skewX: 0,
  skewY: 0,
  transition: transition2,
  x: 0,
  y: 0
};
var animation3 = {
  opacity: 0,
  rotate: 0,
  rotateX: 0,
  rotateY: 0,
  scale: 0.9,
  skewX: 0,
  skewY: 0,
  x: 0,
  y: 6
};
var Overlay = ({ children, blockDocumentScrolling, dismissWithEsc, enabled = true }) => {
  const [visible, setVisible] = useOverlayState({
    blockDocumentScrolling,
    dismissWithEsc: enabled && dismissWithEsc
  });
  return children({
    hide: () => setVisible(false),
    show: () => setVisible(true),
    toggle: () => setVisible(!visible),
    visible: enabled && visible
  });
};
var Variants = motion8.create(React8.Fragment);
var getProps8 = ({
  background,
  height,
  hoverBackground,
  icon,
  iconColor,
  id,
  label,
  link,
  openInNewTab,
  tooltipBackground,
  tooltipText,
  width,
  ...props
}) => {
  return {
    ...props,
    aHQsllLDE: hoverBackground ?? props.aHQsllLDE ?? "rgb(250, 250, 250)",
    dQz4qwzTY: iconColor ?? props.dQz4qwzTY ?? "rgb(17, 17, 17)",
    elEXDZA5K: openInNewTab ?? props.elEXDZA5K ?? false,
    Gs3elWXLF: link ?? props.Gs3elWXLF,
    LEEUumeId: label ?? props.LEEUumeId ?? "Send an email",
    RYpzrPbJZ: icon ?? props.RYpzrPbJZ ?? VQXkl2r1q_default,
    s8z8vrai7: background ?? props.s8z8vrai7 ?? "rgb(255, 255, 255)",
    shDJ6XRTv: tooltipBackground ?? props.shDJ6XRTv ?? "rgb(17, 17, 17)",
    VHgCfihxS: tooltipText ?? props.VHgCfihxS ?? "rgb(255, 255, 255)"
  };
};
var createLayoutDependency = (props, variants) => {
  if (props.layoutDependency) return variants.join("-") + props.layoutDependency;
  return variants.join("-");
};
var Component8 = /* @__PURE__ */ React8.forwardRef(function(props, ref) {
  const fallbackRef = useRef2(null);
  const refBinding = ref ?? fallbackRef;
  const defaultLayoutId = React8.useId();
  const { activeLocale, setLocale } = useLocaleInfo();
  const componentViewport = useComponentViewport();
  const {
    style,
    className,
    layoutId,
    variant,
    RYpzrPbJZ,
    LEEUumeId,
    Gs3elWXLF,
    elEXDZA5K,
    s8z8vrai7,
    aHQsllLDE,
    dQz4qwzTY,
    shDJ6XRTv,
    VHgCfihxS,
    ...restProps
  } = getProps8(props);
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
    defaultVariant: "EzuANXd_w",
    enabledGestures,
    ref: refBinding,
    variant,
    variantClassNames
  });
  const layoutDependency = createLayoutDependency(props, variants);
  const { activeVariantCallback, delay } = useActiveVariantCallback(baseVariant);
  const onMouseEnterujujp2 = ({ overlay }) => activeVariantCallback(async (...args) => {
    setGestureState({ isHovered: true });
    overlay.show();
  });
  const onMouseLeave1pdi2cu = activeVariantCallback(async (...args) => {
    setGestureState({ isHovered: false });
  });
  const sharedStyleClassNames = [];
  const scopingClassNames = cx8(serializationHash, ...sharedStyleClassNames);
  const ref1 = React8.useRef(null);
  return /* @__PURE__ */ _jsx8(LayoutGroup, {
    id: layoutId ?? defaultLayoutId,
    children: /* @__PURE__ */ _jsx8(Variants, {
      animate: variants,
      initial: false,
      children: /* @__PURE__ */ _jsx8(Overlay, {
        blockDocumentScrolling: false,
        dismissWithEsc: false,
        children: (overlay) => /* @__PURE__ */ _jsx8(_Fragment, {
          children: /* @__PURE__ */ _jsx8(Transition, {
            value: transition1,
            children: /* @__PURE__ */ _jsx8(Link, {
              href: Gs3elWXLF,
              motionChild: true,
              nodeId: "EzuANXd_w",
              openInNewTab: elEXDZA5K,
              scopeId: "aXMAJ8Tqz",
              children: /* @__PURE__ */ _jsxs(motion8.a, {
                ...restProps,
                ...gestureHandlers,
                className: `${cx8(scopingClassNames, "framer-45e4xw", className, classNames)} framer-106zl8o`,
                "data-framer-name": "Default",
                "data-highlight": true,
                "data-reset": "button",
                id: `${layoutId}-45e4xw`,
                layoutDependency,
                layoutId: "EzuANXd_w",
                onMouseEnter: onMouseEnterujujp2({ overlay }),
                onMouseLeave: onMouseLeave1pdi2cu,
                ref: refBinding,
                style: {
                  borderBottomLeftRadius: 100,
                  borderBottomRightRadius: 100,
                  borderTopLeftRadius: 100,
                  borderTopRightRadius: 100,
                  ...style
                },
                ...addPropertyOverrides(
                  { "EzuANXd_w-hover": { "data-framer-name": void 0 } },
                  baseVariant,
                  gestureVariant
                ),
                children: [
                  /* @__PURE__ */ _jsx8(Transition, {
                    value: transition1,
                    children: /* @__PURE__ */ _jsx8(motion8.button, {
                      className: "framer-xwp2tn",
                      "data-border": true,
                      "data-framer-name": "Circle",
                      "data-reset": "button",
                      layoutDependency,
                      layoutId: "u1vVVZzMr",
                      style: {
                        "--border-bottom-width": "1px",
                        "--border-color": "rgba(128, 128, 128, 0.2)",
                        "--border-left-width": "1px",
                        "--border-right-width": "1px",
                        "--border-style": "solid",
                        "--border-top-width": "1px",
                        backgroundColor: s8z8vrai7,
                        borderBottomLeftRadius: 100,
                        borderBottomRightRadius: 100,
                        borderTopLeftRadius: 100,
                        borderTopRightRadius: 100,
                        boxShadow: "0px 2px 8px 0px rgba(0, 0, 0, 0.07)"
                      },
                      variants: { "EzuANXd_w-hover": { backgroundColor: aHQsllLDE } },
                      whileHover: animation,
                      children: /* @__PURE__ */ _jsx8(Instance, {
                        animated: true,
                        className: "framer-okjfpc",
                        Component: RYpzrPbJZ,
                        layoutDependency,
                        layoutId: "dZ2B543l4",
                        style: { "--1m973uw": dQz4qwzTY, "--js9iwy": 2 }
                      })
                    })
                  }),
                  /* @__PURE__ */ _jsx8(AnimatePresence, {
                    children: overlay.visible && /* @__PURE__ */ _jsx8(Floating, {
                      alignment: "center",
                      anchorRef: refBinding,
                      className: cx8(scopingClassNames, classNames),
                      collisionDetection: true,
                      collisionDetectionPadding: 20,
                      "data-framer-portal-id": `${layoutId}-45e4xw`,
                      offsetX: 0,
                      offsetY: 0,
                      onDismiss: overlay.hide,
                      placement: "top",
                      safeArea: true,
                      zIndex: 11,
                      children: /* @__PURE__ */ _jsx8(MotionDivWithFX, {
                        __perspectiveFX: false,
                        __smartComponentFX: true,
                        __targetOpacity: 1,
                        animate: animation2,
                        className: "framer-asp1l8",
                        "data-border": true,
                        exit: animation1,
                        initial: animation3,
                        layoutDependency,
                        layoutId: "NwoRfSkS4",
                        ref: ref1,
                        role: "dialog",
                        style: {
                          "--border-bottom-width": "1px",
                          "--border-color": "rgba(128, 128, 128, 0.15)",
                          "--border-left-width": "1px",
                          "--border-right-width": "1px",
                          "--border-style": "solid",
                          "--border-top-width": "1px",
                          backgroundColor: shDJ6XRTv,
                          borderBottomLeftRadius: 8,
                          borderBottomRightRadius: 8,
                          borderTopLeftRadius: 8,
                          borderTopRightRadius: 8,
                          boxShadow: "0px 6px 16px 0px rgba(0, 0, 0, 0.12)"
                        },
                        children: /* @__PURE__ */ _jsx8(RichText, {
                          __fromCanvasComponent: true,
                          children: /* @__PURE__ */ _jsx8(React8.Fragment, {
                            children: /* @__PURE__ */ _jsx8(motion8.p, {
                              dir: "auto",
                              style: {
                                "--font-selector": "SW50ZXItTWVkaXVt",
                                "--framer-font-size": "12px",
                                "--framer-font-weight": "500",
                                "--framer-text-color": "var(--extracted-r6o4lv, var(--variable-reference-VHgCfihxS-aXMAJ8Tqz))"
                              },
                              children: "Send an email"
                            })
                          }),
                          className: "framer-15tfjiv",
                          fonts: ["Inter-Medium"],
                          layoutDependency,
                          layoutId: "CQT6UP3OM",
                          style: {
                            "--extracted-r6o4lv": "var(--variable-reference-VHgCfihxS-aXMAJ8Tqz)",
                            "--variable-reference-VHgCfihxS-aXMAJ8Tqz": VHgCfihxS
                          },
                          text: LEEUumeId,
                          verticalAlignment: "top",
                          withExternalLayout: true
                        })
                      })
                    })
                  })
                ]
              })
            })
          })
        })
      })
    })
  });
});
var css8 = [
  ".framer-YvUEk.framer-106zl8o, .framer-YvUEk .framer-106zl8o { display: block; }",
  ".framer-YvUEk.framer-45e4xw { -webkit-tap-highlight-color: rgba(0, 0, 0, 0); align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: 38px; justify-content: center; padding: 0px; position: relative; text-decoration: none; width: 38px; }",
  ".framer-YvUEk .framer-xwp2tn { align-content: center; align-items: center; cursor: pointer; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: 100%; justify-content: center; padding: 0px; position: relative; width: 1px; will-change: var(--framer-will-change-effect-override, transform); }",
  ".framer-YvUEk .framer-okjfpc { flex: none; height: auto; position: relative; width: 18px; }",
  ".framer-YvUEk .framer-asp1l8 { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 6px 10px 6px 10px; pointer-events: none; position: relative; width: min-content; will-change: var(--framer-will-change-override, transform); }",
  ".framer-YvUEk .framer-15tfjiv { flex: none; height: auto; position: relative; white-space: pre; width: auto; }",
  '.framer-YvUEk[data-border="true"]::after, .framer-YvUEk [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }'
];
var FrameraXMAJ8Tqz = withCSS8(Component8, css8, "framer-YvUEk");
var aXMAJ8Tqz_default = FrameraXMAJ8Tqz;
FrameraXMAJ8Tqz.displayName = "Contact Chip";
FrameraXMAJ8Tqz.defaultProps = { height: 38, width: 38 };
addPropertyControls8(FrameraXMAJ8Tqz, {
  RYpzrPbJZ: {
    defaultValue: {
      identifier: "module:h3DEZhhfkpXKEZZ1xqBI/nIBU3PcGJ9EAuPjoYCPQ/VQXkl2r1q.js:default",
      moduleId: "h3DEZhhfkpXKEZZ1xqBI"
    },
    setModuleId: "Y7SpbVH16cWqMhj75z1M",
    title: "Icon",
    type: ControlType8.VectorSetItem
  },
  LEEUumeId: { defaultValue: "Send an email", title: "Label", type: ControlType8.String },
  onLEEUumeIdChange: { changes: "LEEUumeId", type: ControlType8.ChangeHandler },
  Gs3elWXLF: { title: "Link", type: ControlType8.Link },
  elEXDZA5K: { defaultValue: false, title: "Open In New Tab", type: ControlType8.Boolean },
  onelEXDZA5KChange: { changes: "elEXDZA5K", type: ControlType8.ChangeHandler },
  s8z8vrai7: { defaultValue: "rgb(255, 255, 255)", title: "Background", type: ControlType8.Color },
  aHQsllLDE: {
    defaultValue: "rgb(250, 250, 250)",
    title: "Hover Background",
    type: ControlType8.Color
  },
  dQz4qwzTY: {
    defaultValue: "rgb(17, 17, 17)",
    description: "",
    title: "Icon Color",
    type: ControlType8.Color
  },
  shDJ6XRTv: {
    defaultValue: "rgb(17, 17, 17)",
    title: "Tooltip Background",
    type: ControlType8.Color
  },
  VHgCfihxS: {
    defaultValue: "rgb(255, 255, 255)",
    description: "Built by Matthias \xD6lschlegel \u{1F4AA}\n[Explore more components](https://framer.link/fsd2pgh)",
    title: "Tooltip Text",
    type: ControlType8.Color
  }
});
addFonts(
  FrameraXMAJ8Tqz,
  [
    {
      explicitInter: true,
      fonts: [
        {
          cssFamilyName: "Inter",
          source: "framer",
          style: "normal",
          uiFamilyName: "Inter",
          unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F",
          url: "https://framerusercontent.com/assets/5A3Ce6C9YYmCjpQx9M4inSaKU.woff2",
          weight: "500"
        },
        {
          cssFamilyName: "Inter",
          source: "framer",
          style: "normal",
          uiFamilyName: "Inter",
          unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116",
          url: "https://framerusercontent.com/assets/Qx95Xyt0Ka3SGhinnbXIGpEIyP4.woff2",
          weight: "500"
        },
        {
          cssFamilyName: "Inter",
          source: "framer",
          style: "normal",
          uiFamilyName: "Inter",
          unicodeRange: "U+1F00-1FFF",
          url: "https://framerusercontent.com/assets/6mJuEAguuIuMog10gGvH5d3cl8.woff2",
          weight: "500"
        },
        {
          cssFamilyName: "Inter",
          source: "framer",
          style: "normal",
          uiFamilyName: "Inter",
          unicodeRange: "U+0370-03FF",
          url: "https://framerusercontent.com/assets/xYYWaj7wCU5zSQH0eXvSaS19wo.woff2",
          weight: "500"
        },
        {
          cssFamilyName: "Inter",
          source: "framer",
          style: "normal",
          uiFamilyName: "Inter",
          unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF",
          url: "https://framerusercontent.com/assets/otTaNuNpVK4RbdlT7zDDdKvQBA.woff2",
          weight: "500"
        },
        {
          cssFamilyName: "Inter",
          source: "framer",
          style: "normal",
          uiFamilyName: "Inter",
          unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
          url: "https://framerusercontent.com/assets/UjlFhCnUjxhNfep4oYBPqnEssyo.woff2",
          weight: "500"
        },
        {
          cssFamilyName: "Inter",
          source: "framer",
          style: "normal",
          uiFamilyName: "Inter",
          unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB",
          url: "https://framerusercontent.com/assets/DolVirEGb34pEXEp8t8FQBSK4.woff2",
          weight: "500"
        }
      ]
    }
  ],
  { supportsExplicitInterCodegen: true }
);

// archive:https://framerusercontent.com/modules/GcypVPIJOkxhRqW2Mx8h/7b7hjgo7lXcsSR4KVyCb/Tq6CKxbw3.js
var ChevronDownFonts = getFonts(ZodASoCsI_default);
var ContactChipFonts = getFonts(aXMAJ8Tqz_default);
var MotionDivWithFXWithOptimizedAppearEffect = withOptimizedAppearEffect(withFX2(motion9.div));
var cycleOrder = ["aWliaxrQ5", "l3jsT7aVU", "ti0DLhgpT", "nzgHSeIAv", "vztnHzhAi", "niFeQm5A9"];
var serializationHash2 = "framer-0KrsH";
var variantClassNames2 = {
  aWliaxrQ5: "framer-v-1t32nmf",
  l3jsT7aVU: "framer-v-1ij36mi",
  niFeQm5A9: "framer-v-1ospy10",
  nzgHSeIAv: "framer-v-1frimsu",
  ti0DLhgpT: "framer-v-y8gkd",
  vztnHzhAi: "framer-v-16zz0rh"
};
function addPropertyOverrides2(overrides, ...variants) {
  const nextOverrides = {};
  variants?.forEach((variant) => variant && Object.assign(nextOverrides, overrides[variant]));
  return nextOverrides;
}
var transition12 = { bounce: 0, delay: 0, duration: 0.45, type: "spring" };
var transition22 = { bounce: 0, delay: 0, duration: 0.4, type: "spring" };
var Transition2 = ({ value, children }) => {
  const config = React9.useContext(MotionConfigContext2);
  const transition = value ?? config.transition;
  const contextValue = React9.useMemo(
    () => ({ ...config, transition }),
    [JSON.stringify(transition)]
  );
  return /* @__PURE__ */ _jsx9(MotionConfigContext2.Provider, {
    value: contextValue,
    children
  });
};
var animation4 = {
  opacity: 1,
  rotate: 0,
  rotateX: 0,
  rotateY: 0,
  scale: 1,
  skewX: 0,
  skewY: 0,
  transition: transition22,
  x: 0,
  y: 0
};
var animation12 = {
  opacity: 1e-3,
  rotate: 0,
  rotateX: 0,
  rotateY: 0,
  scale: 0.8,
  skewX: 0,
  skewY: 0,
  x: 0,
  y: 10
};
var transition3 = { bounce: 0, delay: 0.05, duration: 0.4, type: "spring" };
var transition4 = { bounce: 0, delay: 0.1, duration: 0.4, type: "spring" };
var transition5 = { bounce: 0, delay: 0.15, duration: 0.4, type: "spring" };
var transition6 = { bounce: 0, delay: 0.2, duration: 0.4, type: "spring" };
var transition7 = { bounce: 0, delay: 0.25, duration: 0.4, type: "spring" };
var humanReadableVariantMap = {
  "Dark Hover": "l3jsT7aVU",
  "Light Hover": "niFeQm5A9",
  "Rainbow Hover": "nzgHSeIAv",
  Dark: "aWliaxrQ5",
  Light: "vztnHzhAi",
  Rainbow: "ti0DLhgpT"
};
var Variants2 = motion9.create(React9.Fragment);
var useStateVariable = (externalState, setExternalState) => {
  const [internalState, setInternalState] = React9.useState(externalState);
  const [previousExternalState, setPreviousExternalState] = React9.useState(externalState);
  if (setExternalState) {
    return [externalState, setExternalState];
  }
  if (externalState !== previousExternalState) {
    setInternalState(externalState);
    setPreviousExternalState(externalState);
  }
  return [internalState, setInternalState];
};
var getProps9 = ({
  buttonText,
  emailLink,
  emailNewTab,
  emailVisible,
  formLink,
  formNewTab,
  formVisible,
  framerLink,
  framerNewTab,
  framerVisible,
  height,
  id,
  instagramLink,
  instagramNewTab,
  instagramVisible,
  phoneLink,
  phoneNewTab,
  phoneVisible,
  width,
  xLink,
  xNewTab,
  xVisible,
  ...props
}) => {
  return {
    ...props,
    bHszm6loZ: xNewTab ?? props.bHszm6loZ ?? false,
    bWVdyRJ7k: phoneLink ?? props.bWVdyRJ7k,
    cvm1SFUJV: instagramLink ?? props.cvm1SFUJV,
    DAFTsMRtj: buttonText ?? props.DAFTsMRtj ?? "Get in touch",
    DlHJGb4rP: formVisible ?? props.DlHJGb4rP ?? true,
    E3JPBjNO8: phoneVisible ?? props.E3JPBjNO8 ?? true,
    jOJRW6uMK: phoneNewTab ?? props.jOJRW6uMK ?? false,
    knz3IT3EE: emailNewTab ?? props.knz3IT3EE ?? false,
    m_Sg8ofd5: xVisible ?? props.m_Sg8ofd5 ?? true,
    NRcr9S9Q3: xLink ?? props.NRcr9S9Q3,
    ojMNP463m: emailLink ?? props.ojMNP463m,
    PdD1P4JsY: instagramNewTab ?? props.PdD1P4JsY ?? false,
    rIFg3Nq_e: framerNewTab ?? props.rIFg3Nq_e ?? false,
    s1QYxcicM: emailVisible ?? props.s1QYxcicM ?? true,
    T1GJAc03G: instagramVisible ?? props.T1GJAc03G ?? true,
    variant: humanReadableVariantMap[props.variant] ?? props.variant ?? "aWliaxrQ5",
    WUbtkmafI: framerVisible ?? props.WUbtkmafI ?? true,
    wUxpxh3EJ: framerLink ?? props.wUxpxh3EJ,
    wW8CdRPy_: formLink ?? props.wW8CdRPy_,
    YNeC7F3rk: formNewTab ?? props.YNeC7F3rk ?? false
  };
};
var createLayoutDependency2 = (props, variants) => {
  if (props.layoutDependency) return variants.join("-") + props.layoutDependency;
  return variants.join("-");
};
var Component9 = /* @__PURE__ */ React9.forwardRef(function(props, ref) {
  const fallbackRef = useRef3(null);
  const refBinding = ref ?? fallbackRef;
  const defaultLayoutId = React9.useId();
  const { activeLocale, setLocale } = useLocaleInfo2();
  const componentViewport = useComponentViewport2();
  const {
    style,
    className,
    layoutId,
    variant,
    DAFTsMRtj,
    ojMNP463m,
    knz3IT3EE: externalknz3IT3EE,
    onknz3IT3EEChange: setExternalknz3IT3EE,
    s1QYxcicM,
    bWVdyRJ7k,
    jOJRW6uMK: externaljOJRW6uMK,
    onjOJRW6uMKChange: setExternaljOJRW6uMK,
    E3JPBjNO8,
    wW8CdRPy_,
    YNeC7F3rk: externalYNeC7F3rk,
    onYNeC7F3rkChange: setExternalYNeC7F3rk,
    DlHJGb4rP,
    wUxpxh3EJ,
    rIFg3Nq_e: externalrIFg3Nq_e,
    onrIFg3Nq_eChange: setExternalrIFg3Nq_e,
    WUbtkmafI,
    NRcr9S9Q3,
    bHszm6loZ: externalbHszm6loZ,
    onbHszm6loZChange: setExternalbHszm6loZ,
    m_Sg8ofd5,
    cvm1SFUJV,
    PdD1P4JsY: externalPdD1P4JsY,
    onPdD1P4JsYChange: setExternalPdD1P4JsY,
    T1GJAc03G,
    ...restProps
  } = getProps9(props);
  const [knz3IT3EE, setknz3IT3EE] = useStateVariable(externalknz3IT3EE, setExternalknz3IT3EE);
  const [jOJRW6uMK, setjOJRW6uMK] = useStateVariable(externaljOJRW6uMK, setExternaljOJRW6uMK);
  const [YNeC7F3rk, setYNeC7F3rk] = useStateVariable(externalYNeC7F3rk, setExternalYNeC7F3rk);
  const [rIFg3Nq_e, setrIFg3Nq_e] = useStateVariable(externalrIFg3Nq_e, setExternalrIFg3Nq_e);
  const [bHszm6loZ, setbHszm6loZ] = useStateVariable(externalbHszm6loZ, setExternalbHszm6loZ);
  const [PdD1P4JsY, setPdD1P4JsY] = useStateVariable(externalPdD1P4JsY, setExternalPdD1P4JsY);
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
    defaultVariant: "aWliaxrQ5",
    ref: refBinding,
    variant,
    variantClassNames: variantClassNames2
  });
  const layoutDependency = createLayoutDependency2(props, variants);
  const { activeVariantCallback, delay } = useActiveVariantCallback2(baseVariant);
  const onMouseEnter1jsb504 = activeVariantCallback(async (...args) => {
    setGestureState({ isHovered: true });
    setVariant("l3jsT7aVU");
  });
  const onMouseLeaveghj2l7 = activeVariantCallback(async (...args) => {
    setGestureState({ isHovered: false });
    setVariant("aWliaxrQ5");
  });
  const onMouseEntereu06t6 = activeVariantCallback(async (...args) => {
    setGestureState({ isHovered: true });
    setVariant("nzgHSeIAv");
  });
  const onMouseLeavebv7ta2 = activeVariantCallback(async (...args) => {
    setGestureState({ isHovered: false });
    setVariant("ti0DLhgpT");
  });
  const onMouseEnter1fy6uvf = activeVariantCallback(async (...args) => {
    setGestureState({ isHovered: true });
    setVariant("niFeQm5A9");
  });
  const onMouseLeave1172fml = activeVariantCallback(async (...args) => {
    setGestureState({ isHovered: false });
    setVariant("vztnHzhAi");
  });
  const onTapsc9qh6 = activeVariantCallback(async (...args) => {
    setVariant("l3jsT7aVU");
  });
  const onTapfsqb5o = activeVariantCallback(async (...args) => {
    setVariant("aWliaxrQ5");
  });
  const onTapmr2973 = activeVariantCallback(async (...args) => {
    setVariant("nzgHSeIAv");
  });
  const onTaphchp5z = activeVariantCallback(async (...args) => {
    setVariant("ti0DLhgpT");
  });
  const onTap1n0rhts = activeVariantCallback(async (...args) => {
    setVariant("niFeQm5A9");
  });
  const onTapg8jpn3 = activeVariantCallback(async (...args) => {
    setVariant("vztnHzhAi");
  });
  const sharedStyleClassNames = [];
  const scopingClassNames = cx9(serializationHash2, ...sharedStyleClassNames);
  const isDisplayed = () => {
    if (["l3jsT7aVU", "nzgHSeIAv", "niFeQm5A9"].includes(baseVariant)) return true;
    return false;
  };
  return /* @__PURE__ */ _jsx9(LayoutGroup2, {
    id: layoutId ?? defaultLayoutId,
    children: /* @__PURE__ */ _jsx9(Variants2, {
      animate: variants,
      initial: false,
      children: /* @__PURE__ */ _jsx9(Transition2, {
        value: transition12,
        children: /* @__PURE__ */ _jsxs2(motion9.div, {
          ...restProps,
          ...gestureHandlers,
          className: cx9(scopingClassNames, "framer-1t32nmf", className, classNames),
          "data-framer-name": "Dark",
          "data-highlight": true,
          layoutDependency,
          layoutId: "aWliaxrQ5",
          onMouseEnter: onMouseEnter1jsb504,
          ref: refBinding,
          style: { ...style },
          ...addPropertyOverrides2(
            {
              l3jsT7aVU: {
                "data-framer-name": "Dark Hover",
                onMouseEnter: void 0,
                onMouseLeave: onMouseLeaveghj2l7
              },
              niFeQm5A9: {
                "data-framer-name": "Light Hover",
                onMouseEnter: void 0,
                onMouseLeave: onMouseLeave1172fml
              },
              nzgHSeIAv: {
                "data-framer-name": "Rainbow Hover",
                onMouseEnter: void 0,
                onMouseLeave: onMouseLeavebv7ta2
              },
              ti0DLhgpT: { "data-framer-name": "Rainbow", onMouseEnter: onMouseEntereu06t6 },
              vztnHzhAi: { "data-framer-name": "Light", onMouseEnter: onMouseEnter1fy6uvf }
            },
            baseVariant,
            gestureVariant
          ),
          children: [
            /* @__PURE__ */ _jsx9(Transition2, {
              value: transition22,
              children: /* @__PURE__ */ _jsxs2(motion9.button, {
                className: "framer-ugzvdy",
                "data-framer-name": "Pill",
                "aria-expanded": isDisplayed(),
                "data-highlight": true,
                "data-reset": "button",
                layoutDependency,
                layoutId: "u9MUUAAil",
                onTap: onTapsc9qh6,
                style: {
                  "--border-bottom-width": "0px",
                  "--border-color": "rgba(0, 0, 0, 0)",
                  "--border-left-width": "0px",
                  "--border-right-width": "0px",
                  "--border-style": "solid",
                  "--border-top-width": "0px",
                  background: "linear-gradient(120deg, rgb(17, 17, 17) 0%, rgb(17, 17, 17) 25%, rgb(17, 17, 17) 50%, rgb(17, 17, 17) 75%, rgb(17, 17, 17) 100%)",
                  backgroundColor: "rgb(17, 17, 17)",
                  borderBottomLeftRadius: 100,
                  borderBottomRightRadius: 100,
                  borderTopLeftRadius: 100,
                  borderTopRightRadius: 100,
                  boxShadow: "none",
                  scale: 1
                },
                variants: {
                  l3jsT7aVU: {
                    background: "linear-gradient(120deg, rgb(42, 42, 42) 0%, rgb(42, 42, 42) 25%, rgb(42, 42, 42) 50%, rgb(42, 42, 42) 75%, rgb(42, 42, 42) 100%)",
                    backgroundColor: "rgb(42, 42, 42)",
                    scale: 1.02
                  },
                  niFeQm5A9: {
                    "--border-bottom-width": "1px",
                    "--border-color": "rgba(0, 0, 0, 0.1)",
                    "--border-left-width": "1px",
                    "--border-right-width": "1px",
                    "--border-style": "solid",
                    "--border-top-width": "1px",
                    background: "linear-gradient(120deg, rgb(250, 250, 250) 0%, rgb(250, 250, 250) 25%, rgb(250, 250, 250) 50%, rgb(250, 250, 250) 75%, rgb(250, 250, 250) 100%)",
                    backgroundColor: "rgb(250, 250, 250)",
                    boxShadow: "0px 2px 10px 0px rgba(0, 0, 0, 0.08)",
                    scale: 1.02
                  },
                  nzgHSeIAv: {
                    background: "linear-gradient(120deg, rgb(255, 0, 128) 0%, rgb(255, 140, 0) 30%, rgb(255, 200, 40) 50%, rgb(0, 200, 140) 75%, rgb(80, 120, 255) 100%)",
                    backgroundColor: "rgba(0, 0, 0, 0)",
                    scale: 1.02
                  },
                  ti0DLhgpT: {
                    background: "linear-gradient(120deg, rgb(255, 0, 128) 0%, rgb(255, 140, 0) 30%, rgb(255, 200, 40) 50%, rgb(0, 200, 140) 75%, rgb(80, 120, 255) 100%)",
                    backgroundColor: "rgba(0, 0, 0, 0)",
                    scale: 1
                  },
                  vztnHzhAi: {
                    "--border-bottom-width": "1px",
                    "--border-color": "rgba(0, 0, 0, 0.1)",
                    "--border-left-width": "1px",
                    "--border-right-width": "1px",
                    "--border-style": "solid",
                    "--border-top-width": "1px",
                    background: "linear-gradient(120deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 25%, rgb(255, 255, 255) 50%, rgb(255, 255, 255) 75%, rgb(255, 255, 255) 100%)",
                    backgroundColor: "rgb(255, 255, 255)",
                    boxShadow: "0px 2px 10px 0px rgba(0, 0, 0, 0.08)",
                    scale: 1
                  }
                },
                ...addPropertyOverrides2(
                  {
                    l3jsT7aVU: { onTap: onTapfsqb5o },
                    niFeQm5A9: { "data-border": true, onTap: onTapg8jpn3 },
                    nzgHSeIAv: { onTap: onTaphchp5z },
                    ti0DLhgpT: { onTap: onTapmr2973 },
                    vztnHzhAi: { "data-border": true, onTap: onTap1n0rhts }
                  },
                  baseVariant,
                  gestureVariant
                ),
                children: [
                  /* @__PURE__ */ _jsx9(RichText2, {
                    __fromCanvasComponent: true,
                    children: /* @__PURE__ */ _jsx9(React9.Fragment, {
                      children: /* @__PURE__ */ _jsx9(motion9.p, {
                        dir: "auto",
                        style: {
                          "--font-selector": "SW50ZXItU2VtaUJvbGQ=",
                          "--framer-font-weight": "600",
                          "--framer-text-color": "var(--extracted-r6o4lv, rgb(255, 255, 255))"
                        },
                        children: "Button Text"
                      })
                    }),
                    className: "framer-ev7kdx",
                    fonts: ["Inter-SemiBold"],
                    layoutDependency,
                    layoutId: "Kw0QhFTQg",
                    style: { "--extracted-r6o4lv": "rgb(255, 255, 255)" },
                    text: DAFTsMRtj,
                    variants: {
                      niFeQm5A9: { "--extracted-r6o4lv": "rgb(17, 17, 17)" },
                      vztnHzhAi: { "--extracted-r6o4lv": "rgb(17, 17, 17)" }
                    },
                    verticalAlignment: "top",
                    withExternalLayout: true,
                    ...addPropertyOverrides2(
                      {
                        niFeQm5A9: {
                          children: /* @__PURE__ */ _jsx9(React9.Fragment, {
                            children: /* @__PURE__ */ _jsx9(motion9.p, {
                              dir: "auto",
                              style: {
                                "--font-selector": "SW50ZXItU2VtaUJvbGQ=",
                                "--framer-font-weight": "600",
                                "--framer-text-color": "var(--extracted-r6o4lv, rgb(17, 17, 17))"
                              },
                              children: "Button Text"
                            })
                          })
                        },
                        vztnHzhAi: {
                          children: /* @__PURE__ */ _jsx9(React9.Fragment, {
                            children: /* @__PURE__ */ _jsx9(motion9.p, {
                              dir: "auto",
                              style: {
                                "--font-selector": "SW50ZXItU2VtaUJvbGQ=",
                                "--framer-font-weight": "600",
                                "--framer-text-color": "var(--extracted-r6o4lv, rgb(17, 17, 17))"
                              },
                              children: "Button Text"
                            })
                          })
                        }
                      },
                      baseVariant,
                      gestureVariant
                    )
                  }),
                  /* @__PURE__ */ _jsx9(Transition2, {
                    value: transition22,
                    children: /* @__PURE__ */ _jsx9(ZodASoCsI_default, {
                      animated: true,
                      className: "framer-kjud7c",
                      layoutDependency,
                      layoutId: "tZ0z8O3PP",
                      style: { "--1m973uw": "rgb(255, 255, 255)", "--js9iwy": 2, rotate: 0 },
                      variants: {
                        l3jsT7aVU: { rotate: 180 },
                        niFeQm5A9: { "--1m973uw": "rgb(17, 17, 17)", rotate: 180 },
                        nzgHSeIAv: { rotate: 180 },
                        ti0DLhgpT: { rotate: 0 },
                        vztnHzhAi: { "--1m973uw": "rgb(17, 17, 17)", rotate: 0 }
                      }
                    })
                  })
                ]
              })
            }),
            isDisplayed() && /* @__PURE__ */ _jsxs2(MotionDivWithFXWithOptimizedAppearEffect, {
              __perspectiveFX: false,
              __smartComponentFX: true,
              __targetOpacity: 1,
              animate: animation4,
              className: "framer-bw4ikf",
              "data-framer-appear-id": "bw4ikf",
              "data-framer-name": "Channels",
              initial: animation12,
              layoutDependency,
              layoutId: "fC69SmfhU",
              optimized: true,
              children: [
                s1QYxcicM !== false && /* @__PURE__ */ _jsx9(Transition2, {
                  value: transition22,
                  children: /* @__PURE__ */ _jsx9(ComponentViewportProvider, {
                    height: 38,
                    children: /* @__PURE__ */ _jsx9(SmartComponentScopedContainer, {
                      className: "framer-1myjokb-container",
                      "data-framer-name": "Email",
                      layoutDependency,
                      layoutId: "b_kbiBfPj-container",
                      name: "Email",
                      nodeId: "b_kbiBfPj",
                      rendersWithMotion: true,
                      scopeId: "Tq6CKxbw3",
                      style: { opacity: 0 },
                      variants: {
                        l3jsT7aVU: { opacity: 1 },
                        niFeQm5A9: { opacity: 1 },
                        nzgHSeIAv: { opacity: 1 }
                      },
                      children: /* @__PURE__ */ _jsx9(aXMAJ8Tqz_default, {
                        aHQsllLDE: "rgb(250, 250, 250)",
                        dQz4qwzTY: "rgb(17, 17, 17)",
                        elEXDZA5K: knz3IT3EE,
                        Gs3elWXLF: ojMNP463m,
                        height: "100%",
                        id: "b_kbiBfPj",
                        layoutId: "b_kbiBfPj",
                        LEEUumeId: "Email us",
                        name: "Email",
                        onelEXDZA5KChange: setknz3IT3EE,
                        RYpzrPbJZ: VQXkl2r1q_default,
                        s8z8vrai7: "rgb(255, 255, 255)",
                        shDJ6XRTv: "rgb(17, 17, 17)",
                        VHgCfihxS: "rgb(255, 255, 255)",
                        width: "100%",
                        ...addPropertyOverrides2(
                          {
                            l3jsT7aVU: {
                              aHQsllLDE: "rgb(42, 42, 42)",
                              dQz4qwzTY: "rgb(255, 255, 255)",
                              s8z8vrai7: "rgb(17, 17, 17)",
                              shDJ6XRTv: "rgb(255, 255, 255)",
                              VHgCfihxS: "rgb(17, 17, 17)"
                            },
                            nzgHSeIAv: {
                              aHQsllLDE: "rgb(255, 102, 131)",
                              dQz4qwzTY: "rgb(255, 255, 255)",
                              s8z8vrai7: "rgb(255, 77, 109)"
                            }
                          },
                          baseVariant,
                          gestureVariant
                        )
                      })
                    })
                  })
                }),
                E3JPBjNO8 !== false && /* @__PURE__ */ _jsx9(Transition2, {
                  value: transition3,
                  children: /* @__PURE__ */ _jsx9(ComponentViewportProvider, {
                    height: 38,
                    children: /* @__PURE__ */ _jsx9(SmartComponentScopedContainer, {
                      className: "framer-1iofm7d-container",
                      "data-framer-name": "Phone",
                      layoutDependency,
                      layoutId: "RDg7rSR20-container",
                      name: "Phone",
                      nodeId: "RDg7rSR20",
                      rendersWithMotion: true,
                      scopeId: "Tq6CKxbw3",
                      style: { opacity: 0 },
                      variants: {
                        l3jsT7aVU: { opacity: 1 },
                        niFeQm5A9: { opacity: 1 },
                        nzgHSeIAv: { opacity: 1 }
                      },
                      children: /* @__PURE__ */ _jsx9(aXMAJ8Tqz_default, {
                        aHQsllLDE: "rgb(250, 250, 250)",
                        dQz4qwzTY: "rgb(17, 17, 17)",
                        elEXDZA5K: jOJRW6uMK,
                        Gs3elWXLF: bWVdyRJ7k,
                        height: "100%",
                        id: "RDg7rSR20",
                        layoutId: "RDg7rSR20",
                        LEEUumeId: "Call us",
                        name: "Phone",
                        onelEXDZA5KChange: setjOJRW6uMK,
                        RYpzrPbJZ: Ztg2OBemZ_default,
                        s8z8vrai7: "rgb(255, 255, 255)",
                        shDJ6XRTv: "rgb(17, 17, 17)",
                        VHgCfihxS: "rgb(255, 255, 255)",
                        width: "100%",
                        ...addPropertyOverrides2(
                          {
                            l3jsT7aVU: {
                              aHQsllLDE: "rgb(42, 42, 42)",
                              dQz4qwzTY: "rgb(255, 255, 255)",
                              s8z8vrai7: "rgb(17, 17, 17)",
                              shDJ6XRTv: "rgb(255, 255, 255)",
                              VHgCfihxS: "rgb(17, 17, 17)"
                            },
                            nzgHSeIAv: {
                              aHQsllLDE: "rgb(255, 156, 88)",
                              dQz4qwzTY: "rgb(255, 255, 255)",
                              s8z8vrai7: "rgb(255, 138, 61)"
                            }
                          },
                          baseVariant,
                          gestureVariant
                        )
                      })
                    })
                  })
                }),
                DlHJGb4rP !== false && /* @__PURE__ */ _jsx9(Transition2, {
                  value: transition4,
                  children: /* @__PURE__ */ _jsx9(ComponentViewportProvider, {
                    height: 38,
                    children: /* @__PURE__ */ _jsx9(SmartComponentScopedContainer, {
                      className: "framer-1uzs3jm-container",
                      "data-framer-name": "Contact Form",
                      layoutDependency,
                      layoutId: "vFsz7wRml-container",
                      name: "Contact Form",
                      nodeId: "vFsz7wRml",
                      rendersWithMotion: true,
                      scopeId: "Tq6CKxbw3",
                      style: { opacity: 0 },
                      variants: {
                        l3jsT7aVU: { opacity: 1 },
                        niFeQm5A9: { opacity: 1 },
                        nzgHSeIAv: { opacity: 1 }
                      },
                      children: /* @__PURE__ */ _jsx9(aXMAJ8Tqz_default, {
                        aHQsllLDE: "rgb(250, 250, 250)",
                        dQz4qwzTY: "rgb(17, 17, 17)",
                        elEXDZA5K: YNeC7F3rk,
                        Gs3elWXLF: wW8CdRPy_,
                        height: "100%",
                        id: "vFsz7wRml",
                        layoutId: "vFsz7wRml",
                        LEEUumeId: "Contact Form",
                        name: "Contact Form",
                        onelEXDZA5KChange: setYNeC7F3rk,
                        RYpzrPbJZ: gus3tKLgy_default,
                        s8z8vrai7: "rgb(255, 255, 255)",
                        shDJ6XRTv: "rgb(17, 17, 17)",
                        VHgCfihxS: "rgb(255, 255, 255)",
                        width: "100%",
                        ...addPropertyOverrides2(
                          {
                            l3jsT7aVU: {
                              aHQsllLDE: "rgb(42, 42, 42)",
                              dQz4qwzTY: "rgb(255, 255, 255)",
                              s8z8vrai7: "rgb(17, 17, 17)",
                              shDJ6XRTv: "rgb(255, 255, 255)",
                              VHgCfihxS: "rgb(17, 17, 17)"
                            },
                            nzgHSeIAv: {
                              aHQsllLDE: "rgb(255, 208, 97)",
                              dQz4qwzTY: "rgb(255, 255, 255)",
                              s8z8vrai7: "rgb(255, 197, 61)"
                            }
                          },
                          baseVariant,
                          gestureVariant
                        )
                      })
                    })
                  })
                }),
                WUbtkmafI !== false && /* @__PURE__ */ _jsx9(Transition2, {
                  value: transition5,
                  children: /* @__PURE__ */ _jsx9(ComponentViewportProvider, {
                    height: 38,
                    children: /* @__PURE__ */ _jsx9(SmartComponentScopedContainer, {
                      className: "framer-17hu2a9-container",
                      "data-framer-name": "Framer",
                      layoutDependency,
                      layoutId: "p03_HFT7a-container",
                      name: "Framer",
                      nodeId: "p03_HFT7a",
                      rendersWithMotion: true,
                      scopeId: "Tq6CKxbw3",
                      style: { opacity: 0 },
                      variants: {
                        l3jsT7aVU: { opacity: 1 },
                        niFeQm5A9: { opacity: 1 },
                        nzgHSeIAv: { opacity: 1 }
                      },
                      children: /* @__PURE__ */ _jsx9(aXMAJ8Tqz_default, {
                        aHQsllLDE: "rgb(250, 250, 250)",
                        dQz4qwzTY: "rgb(17, 17, 17)",
                        elEXDZA5K: rIFg3Nq_e,
                        Gs3elWXLF: wUxpxh3EJ,
                        height: "100%",
                        id: "p03_HFT7a",
                        layoutId: "p03_HFT7a",
                        LEEUumeId: "Framer",
                        name: "Framer",
                        onelEXDZA5KChange: setrIFg3Nq_e,
                        RYpzrPbJZ: BNIOVLxW7_default,
                        s8z8vrai7: "rgb(255, 255, 255)",
                        shDJ6XRTv: "rgb(17, 17, 17)",
                        VHgCfihxS: "rgb(255, 255, 255)",
                        width: "100%",
                        ...addPropertyOverrides2(
                          {
                            l3jsT7aVU: {
                              aHQsllLDE: "rgb(42, 42, 42)",
                              dQz4qwzTY: "rgb(255, 255, 255)",
                              s8z8vrai7: "rgb(17, 17, 17)",
                              shDJ6XRTv: "rgb(255, 255, 255)",
                              VHgCfihxS: "rgb(17, 17, 17)"
                            },
                            nzgHSeIAv: {
                              aHQsllLDE: "rgb(72, 210, 197)",
                              dQz4qwzTY: "rgb(255, 255, 255)",
                              s8z8vrai7: "rgb(46, 196, 182)"
                            }
                          },
                          baseVariant,
                          gestureVariant
                        )
                      })
                    })
                  })
                }),
                m_Sg8ofd5 !== false && /* @__PURE__ */ _jsx9(Transition2, {
                  value: transition6,
                  children: /* @__PURE__ */ _jsx9(ComponentViewportProvider, {
                    height: 38,
                    children: /* @__PURE__ */ _jsx9(SmartComponentScopedContainer, {
                      className: "framer-ovbuyc-container",
                      "data-framer-name": "X",
                      layoutDependency,
                      layoutId: "SvvoYSo78-container",
                      name: "X",
                      nodeId: "SvvoYSo78",
                      rendersWithMotion: true,
                      scopeId: "Tq6CKxbw3",
                      style: { opacity: 0 },
                      variants: {
                        l3jsT7aVU: { opacity: 1 },
                        niFeQm5A9: { opacity: 1 },
                        nzgHSeIAv: { opacity: 1 }
                      },
                      children: /* @__PURE__ */ _jsx9(aXMAJ8Tqz_default, {
                        aHQsllLDE: "rgb(250, 250, 250)",
                        dQz4qwzTY: "rgb(17, 17, 17)",
                        elEXDZA5K: bHszm6loZ,
                        Gs3elWXLF: NRcr9S9Q3,
                        height: "100%",
                        id: "SvvoYSo78",
                        layoutId: "SvvoYSo78",
                        LEEUumeId: "X / Twitter",
                        name: "X",
                        onelEXDZA5KChange: setbHszm6loZ,
                        RYpzrPbJZ: Mw5uJ99Co_default,
                        s8z8vrai7: "rgb(255, 255, 255)",
                        shDJ6XRTv: "rgb(17, 17, 17)",
                        VHgCfihxS: "rgb(255, 255, 255)",
                        width: "100%",
                        ...addPropertyOverrides2(
                          {
                            l3jsT7aVU: {
                              aHQsllLDE: "rgb(42, 42, 42)",
                              dQz4qwzTY: "rgb(255, 255, 255)",
                              s8z8vrai7: "rgb(17, 17, 17)",
                              shDJ6XRTv: "rgb(255, 255, 255)",
                              VHgCfihxS: "rgb(17, 17, 17)"
                            },
                            nzgHSeIAv: {
                              aHQsllLDE: "rgb(107, 145, 255)",
                              dQz4qwzTY: "rgb(255, 255, 255)",
                              s8z8vrai7: "rgb(78, 124, 255)"
                            }
                          },
                          baseVariant,
                          gestureVariant
                        )
                      })
                    })
                  })
                }),
                T1GJAc03G !== false && /* @__PURE__ */ _jsx9(Transition2, {
                  value: transition7,
                  children: /* @__PURE__ */ _jsx9(ComponentViewportProvider, {
                    height: 38,
                    children: /* @__PURE__ */ _jsx9(SmartComponentScopedContainer, {
                      className: "framer-1523ugg-container",
                      "data-framer-name": "Instagram",
                      layoutDependency,
                      layoutId: "q8ERTO6f5-container",
                      name: "Instagram",
                      nodeId: "q8ERTO6f5",
                      rendersWithMotion: true,
                      scopeId: "Tq6CKxbw3",
                      style: { opacity: 0 },
                      variants: {
                        l3jsT7aVU: { opacity: 1 },
                        niFeQm5A9: { opacity: 1 },
                        nzgHSeIAv: { opacity: 1 }
                      },
                      children: /* @__PURE__ */ _jsx9(aXMAJ8Tqz_default, {
                        aHQsllLDE: "rgb(250, 250, 250)",
                        dQz4qwzTY: "rgb(17, 17, 17)",
                        elEXDZA5K: PdD1P4JsY,
                        Gs3elWXLF: cvm1SFUJV,
                        height: "100%",
                        id: "q8ERTO6f5",
                        layoutId: "q8ERTO6f5",
                        LEEUumeId: "Instagram",
                        name: "Instagram",
                        onelEXDZA5KChange: setPdD1P4JsY,
                        RYpzrPbJZ: SP4n0DCbm_default,
                        s8z8vrai7: "rgb(255, 255, 255)",
                        shDJ6XRTv: "rgb(17, 17, 17)",
                        VHgCfihxS: "rgb(255, 255, 255)",
                        width: "100%",
                        ...addPropertyOverrides2(
                          {
                            l3jsT7aVU: {
                              aHQsllLDE: "rgb(42, 42, 42)",
                              dQz4qwzTY: "rgb(255, 255, 255)",
                              s8z8vrai7: "rgb(17, 17, 17)",
                              shDJ6XRTv: "rgb(255, 255, 255)",
                              VHgCfihxS: "rgb(17, 17, 17)"
                            },
                            nzgHSeIAv: {
                              aHQsllLDE: "rgb(207, 109, 255)",
                              dQz4qwzTY: "rgb(255, 255, 255)",
                              s8z8vrai7: "rgb(195, 77, 255)"
                            }
                          },
                          baseVariant,
                          gestureVariant
                        )
                      })
                    })
                  })
                })
              ]
            })
          ]
        })
      })
    })
  });
});
var css9 = [
  ".framer-0KrsH.framer-1n7wvti, .framer-0KrsH .framer-1n7wvti { display: block; }",
  ".framer-0KrsH.framer-1t32nmf { align-content: center; align-items: center; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: min-content; }",
  ".framer-0KrsH .framer-ugzvdy { -webkit-tap-highlight-color: rgba(0, 0, 0, 0); align-content: center; align-items: center; cursor: pointer; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 8px; height: 52px; justify-content: center; min-width: 174px; padding: 14px 28px 14px 28px; position: relative; width: min-content; }",
  ".framer-0KrsH .framer-ev7kdx { flex: none; height: auto; position: relative; white-space: pre; width: auto; }",
  ".framer-0KrsH .framer-kjud7c { flex: none; height: auto; position: relative; width: 16px; }",
  ".framer-0KrsH .framer-bw4ikf { align-content: center; align-items: center; align-self: stretch; display: flex; flex: none; flex-direction: row; flex-wrap: wrap; gap: 8px; height: min-content; justify-content: center; padding: 0px; position: relative; width: auto; }",
  ".framer-0KrsH .framer-1myjokb-container, .framer-0KrsH .framer-1iofm7d-container, .framer-0KrsH .framer-1uzs3jm-container, .framer-0KrsH .framer-17hu2a9-container, .framer-0KrsH .framer-ovbuyc-container, .framer-0KrsH .framer-1523ugg-container { flex: none; height: auto; position: relative; width: auto; }",
  '.framer-0KrsH[data-border="true"]::after, .framer-0KrsH [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }'
];
var FramerTq6CKxbw3 = withCSS9(Component9, css9, "framer-0KrsH");
var Tq6CKxbw3_default = FramerTq6CKxbw3;
FramerTq6CKxbw3.displayName = "Social Links Button";
FramerTq6CKxbw3.defaultProps = { height: 54, width: 174 };
addPropertyControls9(FramerTq6CKxbw3, {
  variant: {
    options: ["aWliaxrQ5", "l3jsT7aVU", "ti0DLhgpT", "nzgHSeIAv", "vztnHzhAi", "niFeQm5A9"],
    optionTitles: ["Dark", "Dark Hover", "Rainbow", "Rainbow Hover", "Light", "Light Hover"],
    title: "Variant",
    type: ControlType9.Enum
  },
  DAFTsMRtj: { defaultValue: "Get in touch", title: "Button Text", type: ControlType9.String },
  onDAFTsMRtjChange: { changes: "DAFTsMRtj", type: ControlType9.ChangeHandler },
  ojMNP463m: { title: "Email Link", type: ControlType9.Link },
  knz3IT3EE: { defaultValue: false, title: "Email New Tab", type: ControlType9.Boolean },
  onknz3IT3EEChange: { changes: "knz3IT3EE", type: ControlType9.ChangeHandler },
  s1QYxcicM: { defaultValue: true, title: "Email Visible", type: ControlType9.Boolean },
  ons1QYxcicMChange: { changes: "s1QYxcicM", type: ControlType9.ChangeHandler },
  bWVdyRJ7k: { title: "Phone Link", type: ControlType9.Link },
  jOJRW6uMK: { defaultValue: false, title: "Phone New Tab", type: ControlType9.Boolean },
  onjOJRW6uMKChange: { changes: "jOJRW6uMK", type: ControlType9.ChangeHandler },
  E3JPBjNO8: { defaultValue: true, title: "Phone Visible", type: ControlType9.Boolean },
  onE3JPBjNO8Change: { changes: "E3JPBjNO8", type: ControlType9.ChangeHandler },
  wW8CdRPy_: { title: "Form Link", type: ControlType9.Link },
  YNeC7F3rk: { defaultValue: false, title: "Form New Tab", type: ControlType9.Boolean },
  onYNeC7F3rkChange: { changes: "YNeC7F3rk", type: ControlType9.ChangeHandler },
  DlHJGb4rP: { defaultValue: true, title: "Form Visible", type: ControlType9.Boolean },
  onDlHJGb4rPChange: { changes: "DlHJGb4rP", type: ControlType9.ChangeHandler },
  wUxpxh3EJ: { title: "Framer Link", type: ControlType9.Link },
  rIFg3Nq_e: { defaultValue: false, title: "Framer New Tab", type: ControlType9.Boolean },
  onrIFg3Nq_eChange: { changes: "rIFg3Nq_e", type: ControlType9.ChangeHandler },
  WUbtkmafI: { defaultValue: true, title: "Framer Visible", type: ControlType9.Boolean },
  onWUbtkmafIChange: { changes: "WUbtkmafI", type: ControlType9.ChangeHandler },
  NRcr9S9Q3: { title: "X Link", type: ControlType9.Link },
  bHszm6loZ: { defaultValue: false, title: "X New Tab", type: ControlType9.Boolean },
  onbHszm6loZChange: { changes: "bHszm6loZ", type: ControlType9.ChangeHandler },
  m_Sg8ofd5: { defaultValue: true, title: "X Visible", type: ControlType9.Boolean },
  onm_Sg8ofd5Change: { changes: "m_Sg8ofd5", type: ControlType9.ChangeHandler },
  cvm1SFUJV: { title: "Instagram Link", type: ControlType9.Link },
  PdD1P4JsY: { defaultValue: false, title: "Instagram New Tab", type: ControlType9.Boolean },
  onPdD1P4JsYChange: { changes: "PdD1P4JsY", type: ControlType9.ChangeHandler },
  T1GJAc03G: {
    defaultValue: true,
    description: "Built by Matthias \xD6lschlegel \u{1F4AA}\n[Explore more components](https://framer.link/fsd2pgh)",
    title: "Instagram Visible",
    type: ControlType9.Boolean
  },
  onT1GJAc03GChange: { changes: "T1GJAc03G", type: ControlType9.ChangeHandler }
});
addFonts2(
  FramerTq6CKxbw3,
  [
    {
      explicitInter: true,
      fonts: [
        {
          cssFamilyName: "Inter",
          source: "framer",
          style: "normal",
          uiFamilyName: "Inter",
          unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F",
          url: "https://framerusercontent.com/assets/hyOgCu0Xnghbimh0pE8QTvtt2AU.woff2",
          weight: "600"
        },
        {
          cssFamilyName: "Inter",
          source: "framer",
          style: "normal",
          uiFamilyName: "Inter",
          unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116",
          url: "https://framerusercontent.com/assets/NeGmSOXrPBfEFIy5YZeHq17LEDA.woff2",
          weight: "600"
        },
        {
          cssFamilyName: "Inter",
          source: "framer",
          style: "normal",
          uiFamilyName: "Inter",
          unicodeRange: "U+1F00-1FFF",
          url: "https://framerusercontent.com/assets/oYaAX5himiTPYuN8vLWnqBbfD2s.woff2",
          weight: "600"
        },
        {
          cssFamilyName: "Inter",
          source: "framer",
          style: "normal",
          uiFamilyName: "Inter",
          unicodeRange: "U+0370-03FF",
          url: "https://framerusercontent.com/assets/lEJLP4R0yuCaMCjSXYHtJw72M.woff2",
          weight: "600"
        },
        {
          cssFamilyName: "Inter",
          source: "framer",
          style: "normal",
          uiFamilyName: "Inter",
          unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF",
          url: "https://framerusercontent.com/assets/cRJyLNuTJR5jbyKzGi33wU9cqIQ.woff2",
          weight: "600"
        },
        {
          cssFamilyName: "Inter",
          source: "framer",
          style: "normal",
          uiFamilyName: "Inter",
          unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
          url: "https://framerusercontent.com/assets/yDtI2UI8XcEg1W2je9XPN3Noo.woff2",
          weight: "600"
        },
        {
          cssFamilyName: "Inter",
          source: "framer",
          style: "normal",
          uiFamilyName: "Inter",
          unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB",
          url: "https://framerusercontent.com/assets/A0Wcc7NgXMjUuFdquHDrIZpzZw0.woff2",
          weight: "600"
        }
      ]
    },
    ...ChevronDownFonts,
    ...ContactChipFonts
  ],
  { supportsExplicitInterCodegen: true }
);
FramerTq6CKxbw3.loader = {
  load: (props, context) => {
    const locale = context.locale;
    return Promise.allSettled([forwardLoader(aXMAJ8Tqz_default, {}, context)]);
  }
};
var __FramerMetadata__ = {
  exports: {
    default: {
      type: "reactComponent",
      name: "FramerTq6CKxbw3",
      slots: [],
      annotations: {
        framerVariables: '{"DAFTsMRtj":"buttonText","ojMNP463m":"emailLink","knz3IT3EE":"emailNewTab","s1QYxcicM":"emailVisible","bWVdyRJ7k":"phoneLink","jOJRW6uMK":"phoneNewTab","E3JPBjNO8":"phoneVisible","wW8CdRPy_":"formLink","YNeC7F3rk":"formNewTab","DlHJGb4rP":"formVisible","wUxpxh3EJ":"framerLink","rIFg3Nq_e":"framerNewTab","WUbtkmafI":"framerVisible","NRcr9S9Q3":"xLink","bHszm6loZ":"xNewTab","m_Sg8ofd5":"xVisible","cvm1SFUJV":"instagramLink","PdD1P4JsY":"instagramNewTab","T1GJAc03G":"instagramVisible"}',
        framerIntrinsicWidth: "174",
        framerIntrinsicHeight: "54",
        framerAutoSizeImages: "true",
        framerComponentViewportWidth: "true",
        framerDisplayContentsDiv: "false",
        framerContractVersion: "1",
        framerColorSyntax: "true",
        framerCanvasComponentVariantDetails: '{"propertyName":"variant","data":{"default":{"layout":["auto","auto"]},"l3jsT7aVU":{"layout":["auto","auto"]},"ti0DLhgpT":{"layout":["auto","auto"]},"nzgHSeIAv":{"layout":["auto","auto"]},"vztnHzhAi":{"layout":["auto","auto"]},"niFeQm5A9":{"layout":["auto","auto"]}}}',
        framerImmutableVariables: "true"
      }
    },
    Props: { type: "tsType", annotations: { framerContractVersion: "1" } },
    __FramerMetadata__: { type: "variable" }
  }
};
import { MotionConfig as UserMotionConfig } from "unframer";
import { jsx as renderElement } from "react/jsx-runtime";
function FreeUIOriginal(props) {
  return renderElement(UserMotionConfig, { reducedMotion: "user", children: renderElement(Tq6CKxbw3_default, props) });
}

export {
  __FramerMetadata__,
  FreeUIOriginal as default
};
