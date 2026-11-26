"use strict";

exports.__esModule = true;
exports.default = void 0;
var _styleFn = require("../styleFn");
var _Svg = require("../zhn/Svg");
var _CL = require("./CL");
var _jsxRuntime = require("preact/jsx-runtime");
const S_SVG_OPEN = (0, _styleFn.crColorStyle)(_CL.COLOR_OPTIONS_OPEN),
  S_SVG_CLOSE = (0, _styleFn.crColorStyle)(_CL.COLOR_OPTIONS_CLOSE);
const ArrowCell = props => (0, _jsxRuntime.jsx)("button", {
  "aria-label": "Toggle suggestions",
  type: "button",
  className: _CL.CL_BT_ARROW,
  tabIndex: "-1",
  onClick: props.onClick,
  children: (0, _jsxRuntime.jsx)(_Svg.SvgArrowDown, {
    style: props.isShowOption ? S_SVG_OPEN : S_SVG_CLOSE
  })
});
var _default = exports.default = ArrowCell;
//# sourceMappingURL=ArrowCell.js.map