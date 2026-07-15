import colorNames from "colornames"

const ColorInput = ({ color, setColor, setHexValue, isDarkText, setIsDarkText }) => {
  return (
    <form action="">
        <input 
        autoFocus
        value={color} 
        type="text" 
        placeholder="Add color name" 
        onChange={(e) => {
          setColor(e.target.value)
          setHexValue(colorNames(e.target.value))
        }}
      />
      <button type="button" onClick={() => setIsDarkText(!isDarkText)}>Toggle Text Color</button>
    </form>
  )
}

export default ColorInput