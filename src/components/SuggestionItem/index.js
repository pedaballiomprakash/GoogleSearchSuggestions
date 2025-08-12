import './index.css'

const SuggestionItem = props => {
  const {suggestionItem, onArrowClick} = props
  const {suggestion} = suggestionItem
  const onArrow = () => {
    onArrowClick(suggestion)
  }
  return (
    <li className="suggestion-list">
      <p className="suggestion">{suggestion}</p>
      <img
        src="https://assets.ccbp.in/frontend/react-js/diagonal-arrow-left-up.png"
        className="arrow-img"
        alt="arrow"
        onClick={onArrow}
      />
    </li>
  )
}

export default SuggestionItem
