
const CL_BT = "bt"
, S_BT = {
  position: 'relative',
  color: '#673ab7',
  padding: '6px 8px',
  marginLeft: '16px',
  fontSize: '16px',
  fontWeight: 'bold',
  border: '2px solid #673ab7',
  borderRadius: '8px'
};

const Button = (props) => (
  <button
    type="button"
    className={CL_BT}
    style={{...S_BT, ...props.style}}
    onClick={props.onClick}
  >
   {props.caption}
  </button>
);

export default Button
