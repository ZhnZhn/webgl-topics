const SVG_LINECAP_PROPS = {
  strokeWidth: "2",
  strokeLinecap: "round",
  strokeLinejoin: "round"
};

const _crWidthHeightViewBoxProps = (
  width,
  height,
  viewBox
) => ({
  "aria-hidden": "true",
  xlmns: "http://www.w3.org/2000/svg",
  width,
  height,
  viewBox,
  ...SVG_LINECAP_PROPS
});

export const Svg = ({
  w,
  h=w,
  children,
  ...restProps
}) => (
  <svg
    {..._crWidthHeightViewBoxProps(
      `${w}px`,
      `${h}px`,
      `0 0 ${w} ${h}`
    )}
    {...restProps}
  >
    {children}
  </svg>
)

export const Svg100 = ({
  w=12,
  h=w,
  children,
  ...restProps
}) => (
  <svg
    {..._crWidthHeightViewBoxProps(
      "100%",
      "100%",
      `0 0 ${w} ${h}`
    )}
    {...restProps}
    preserveAspectRatio="none"
  >
   {children}
  </svg>
)

const S_SVG_X = { padding: 2 };
export const SvgX = () => (
  <Svg100 style={S_SVG_X}>
    <path d="M 0,0 L 12,12" />
    <path d="M 12,0 L 0,12" />
  </Svg100>
)

export const SvgArrowDown = (props) => (
  <Svg
    w="20"
    focusable="false"
    style={props.style}
  >
    <path d="M 3,6 L 10,12.5 M 10,12.5 L 17,6" />
  </Svg>
)
