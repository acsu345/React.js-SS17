
import './App.css'
import ChangeColor from './components/ChangeColor'
import CheckBox from './components/CheckBox'
import CountText from './components/CountText'
import Exercise01 from './components/Exercise01'
import Exercise02 from './components/Exercise02'
import Main from './components/Exercise09/Main'
import Form from './components/Form'
import Select from './components/Select'
import Toggle from './components/Toggle'
function App() {
  return (
    <>
    <Exercise01/>
    <div>
      <Exercise02/>
    </div>
    <div>
      <ChangeColor/>
    </div>
    <div>
      <Toggle/>
    </div>
    <div>
      <Form/>
    </div>
    <div>
      <CountText/>
    </div>
    <div>
      <Select/>
    </div>
    <div>
      <CheckBox/>
    </div>
    <div>
      <Main/>
    </div>
    </>
  )
}

export default App
