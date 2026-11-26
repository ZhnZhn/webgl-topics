import BtCircle from '../zhn/ButtonCircle2';
import { SvgX } from '../zhn/Svg';

import {
  CL_FOOTER_NOT_SELECTED,
  CL_FOOTER_BTS,
  CL_FOOTER_INDEX,
  CL_FOOTER_MARGIN,
  COLOR_OPTIONS_OPEN
} from './CL';

const S_BT_CIRCLE = {
  backgroundColor: '#e1e1cb',
  height: '32px',
  lineHeight: 'unset',
  padding: '6px',
  stroke: COLOR_OPTIONS_OPEN
};

const OptionsFooter = (props) => (
  <div className={CL_FOOTER_NOT_SELECTED}>
    <span className={CL_FOOTER_INDEX}>
      <span ref={props.refIndexNode}>
        {props.indexActiveOption}
      </span>
      <span>
         : {props.nFiltered}: {props.nAll}
      </span>
    </span>
    <span className={CL_FOOTER_BTS}>
      <BtCircle
        ariaLabel="Clear input and close options"
        style={S_BT_CIRCLE}
        onClick={props.onClear}
      >
        <SvgX />
      </BtCircle>
    </span>
  </div>
);

export default OptionsFooter
