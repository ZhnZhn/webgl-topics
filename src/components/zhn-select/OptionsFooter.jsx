import BtCircle from '../zhn/ButtonCircle2';

import {
  CL_FOOTER,
  CL_NOT_SELECTED,
  CL_FOOTER_BTS,
  CL_FOOTER_INDEX,
  CL_FOOTER_MARGIN
} from './CL';

const S_BT_CIRCLE = {
  backgroundColor: '#949ab4'
};

const OptionsFooter = (props) => (
  <div className={`${CL_FOOTER} ${CL_NOT_SELECTED}`}>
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
         style={S_BT_CIRCLE}
         caption="CL"
         onClick={props.onClear}
      />
    </span>
  </div>
);

export default OptionsFooter
