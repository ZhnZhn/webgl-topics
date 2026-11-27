import useRefValue from '../hooks/useRefValue'

import OpenClose from '../zhn/OpenClose';
import RowProp from './RowProp';

import {
  S_OPEN_CLOSE,
  S_PB_8,
  S_LABEL_PERSPECTIVE
} from './Panel.Style';

const PanelPerspective = ({
  perspectiveNear,
  perspectiveFar,
  onGetComp
}) => {
  const _fnAfterSet = useRefValue(comp => {
    comp.createPerspective(comp)
  });
  return (
    <OpenClose
       caption="Perspective"
       style={S_OPEN_CLOSE}
       childrenStyle={S_PB_8}
    >
      <RowProp
         labelBy="Near"
         inputId="pNear"
         value={perspectiveNear}
         propKey="perspectiveNear"
         styleLabel={S_LABEL_PERSPECTIVE}
         onGetComp={onGetComp}
         fnAfterSet={_fnAfterSet}
      />
      <RowProp
         labelBy="Far"
         inputId="pFar"
         value={perspectiveFar}
         styleLabel={S_LABEL_PERSPECTIVE}
         propKey="perspectiveFar"
         onGetComp={onGetComp}
         fnAfterSet={_fnAfterSet}
      />
    </OpenClose>
  );
}

/*
PanelPerspective.propTypes = {
  perspectiveNear: PropTypes.number.isRequired,
  perspectiveFar: PropTypes.number.isRequired,
  onGetComp: PropTypes.func.isRequired
}
*/

export default PanelPerspective
