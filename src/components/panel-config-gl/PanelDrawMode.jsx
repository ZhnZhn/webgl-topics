import { useCallback } from '../uiApi';
import useProperty from '../hooks/useProperty';

import OpenClose from '../zhn/OpenClose';
import ButtonSet from '../zhn/ButtonSet';
import InputSelect from '../zhn-select/InputSelect';

import {
  S_OPEN_CLOSE,
  S_PB_8,
  S_OC_DIV,
  S_INPUT_SELECT
} from './Panel.Style';

const DRAW_MODE_OPTIONS = [
  { caption: "TRIANGLES", value: "TRIANGLES" },
  { caption: "TRIANGLE_STRIP", value: "TRIANGLE_STRIP" },
  { caption: "TRIANGLE_FAN", value: "TRIANGLE_FAN" },
  { caption: "LINES", value: "LINES" },
  { caption: "LINE_STRIP", value: "LINE_STRIP" },
  { caption: "LINE_LOOP", value: "LINE_LOOP" },
  { caption: "POINTS", value: "POINTS" }
];

const S_BT_SET = {
  position: 'relative',
  top: '-6px'
};

const PanelDrawMode = ({
  onGetComp
}) => {
  const [
    setDrawMode,
    getDrawMode
  ] = useProperty()
  , _hSetDrawMode = useCallback(() => {
    const drawMode = getDrawMode()
    if (drawMode) {
      const comp = onGetComp();
      comp.drawMode = drawMode.value;
    }
  }, [onGetComp, getDrawMode]);

  return (
    <OpenClose
      caption="DrawMode"
      style={S_OPEN_CLOSE}
      childrenStyle={S_PB_8}
    >
      <div style={S_OC_DIV}>
        <InputSelect
          width="170"
          options={DRAW_MODE_OPTIONS}
          styleRoot={S_INPUT_SELECT}
          onSelect={setDrawMode}
        />
        <ButtonSet
           style={S_BT_SET}
           mode={1}
           onClick={_hSetDrawMode}
        />
      </div>
    </OpenClose>
  );
}

export default PanelDrawMode
