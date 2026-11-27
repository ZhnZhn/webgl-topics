import useRefValue from '../hooks/useRefValue';

import OpenClose from '../zhn/OpenClose';
import RowProp from './RowProp';

import {
  S_OPEN_CLOSE,
  S_PB_8
} from './Panel.Style';

const PanelTranslate = ({
  zMatrixTranslate,
  onGetComp
}) => {
  const _fnAfterSet = useRefValue(comp => {
    comp.configMatrix(comp)
  });
  return (
    <OpenClose
      caption="Translate"
      style={S_OPEN_CLOSE}
      childrenStyle={S_PB_8}
    >
      <RowProp
        labelBy="Z"
        inputId="tZ"
        value={zMatrixTranslate}
        propKey="zMatrixTranslate"
        onGetComp={onGetComp}
        fnAfterSet={_fnAfterSet}
      />
    </OpenClose>
  );
}

/*
PanelTranslate.propTypes = {
  zMatrixTranslate: PropTypes.number.isRequired,
  onGetComp: PropTypes.func.isRequired
}
*/

export default PanelTranslate
