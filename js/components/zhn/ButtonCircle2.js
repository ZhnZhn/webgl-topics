"use strict";

exports.__esModule = true;
exports.default = void 0;
var _styleFn = require("../styleFn");
var _jsxRuntime = require("preact/jsx-runtime");
const CL_BT_CIRCLE_2 = 'zhn-bt-circle2';
const ButtonCircle2 = props => props.caption || props.children ? (0, _jsxRuntime.jsx)("button", {
  "aria-label": props.ariaLabel,
  "data-loader": props.dataLoader,
  type: "button",
  className: (0, _styleFn.crCn)(CL_BT_CIRCLE_2, props.className),
  style: props.style,
  onClick: props.onClick,
  children: props.children ? props.children : props.caption
}) : null;
var _default = exports.default = ButtonCircle2;
//# sourceMappingURL=ButtonCircle2.js.map