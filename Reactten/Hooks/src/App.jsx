import Child from './Child.jsx';
function App(){
  return(
  <>
  <Child>
    <Example/>
  </Child>
  </>
  );
}
function Example(){
  return(
    <>
    <h1>I am example for App.jsx</h1>
    </>
  )
}
export default App;