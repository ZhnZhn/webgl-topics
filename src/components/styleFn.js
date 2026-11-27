const _isArr = Array.isArray;

const _getCn = (arrOrStr) => _isArr(arrOrStr)
  ? arrOrStr[0] ? arrOrStr[1] : ''
  : arrOrStr || '';

export const crCn = (conf1, conf2) => {
  const _cl1 = _getCn(conf1)
  , _cl2 = _getCn(conf2);
  return _cl1
    ? _cl2 ? `${_cl1} ${_cl2}` : _cl1
    : _cl2 || void 0 ;
}

export const CL_NOT_SELECTED = "not-selected"

const _fCrStyle = propName => value => ({
  [propName]: value
});

export const crColorStyle = _fCrStyle('color')
export const crBorderColorStyle = _fCrStyle('borderColor')


const _crDisplayStyle = _fCrStyle('display');
export const S_INLINE = _crDisplayStyle('inline')
export const S_INLINE_BLOCK = _crDisplayStyle('inline-block')
export const S_BLOCK = _crDisplayStyle('block')
export const S_NONE = _crDisplayStyle('none')
export const S_FLEX = _crDisplayStyle('flex')


