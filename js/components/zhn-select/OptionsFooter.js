"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
exports.__esModule = true;
exports.default = void 0;
var _ButtonCircle = _interopRequireDefault(require("../zhn/ButtonCircle2"));
var _Svg = require("../zhn/Svg");
var _CL = require("./CL");
var _jsxRuntime = require("preact/jsx-runtime");
const S_BT_CIRCLE = {
  backgroundColor: '#e1e1cb',
  height: '32px',
  lineHeight: 'unset',
  padding: '6px',
  stroke: _CL.COLOR_OPTIONS_OPEN
};
const OptionsFooter = props => (0, _jsxRuntime.jsxs)("div", {
  className: _CL.CL_FOOTER_NOT_SELECTED,
  children: [(0, _jsxRuntime.jsxs)("span", {
    className: _CL.CL_FOOTER_INDEX,
    children: [(0, _jsxRuntime.jsx)("span", {
      ref: props.refIndexNode,
      children: props.indexActiveOption
    }), (0, _jsxRuntime.jsxs)("span", {
      children: [": ", props.nFiltered, ": ", props.nAll]
    })]
  }), (0, _jsxRuntime.jsx)("span", {
    className: _CL.CL_FOOTER_BTS,
    children: (0, _jsxRuntime.jsx)(_ButtonCircle.default, {
      ariaLabel: "Clear input and close options",
      style: S_BT_CIRCLE,
      onClick: props.onClear,
      children: (0, _jsxRuntime.jsx)(_Svg.SvgX, {})
    })
  })]
});
var _default = exports.default = OptionsFooter;
//# sourceMappingURL=OptionsFooter.js.map