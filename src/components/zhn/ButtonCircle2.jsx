import { crCn } from '../styleFn';

const CL_BT_CIRCLE_2 = 'zhn-bt-circle2';

const ButtonCircle2 = (
  props
) => props.caption || props.children ? (
  <button
     aria-label={props.ariaLabel}
     data-loader={props.dataLoader}
     type="button"
     className={crCn(CL_BT_CIRCLE_2, props.className)}
     style={props.style}
     onClick={props.onClick}
  >
    {props.children ? props.children : props.caption}
  </button>
) : null;

export default ButtonCircle2
