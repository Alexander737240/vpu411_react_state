import logo from './logo.svg';
import './App.css';
import Hello from './Hello'
import Form from './Form';
import Range from './Range';
import Posts from './Posts';


function App() {
  let posts =
  [
    {title: 'C++ Base', content: 'Основы программирования на языке C++'},
    {title: 'C++ OOP', content: 'Обьектно-ориентированное программирование на языке C++' },
    {title: 'Windows via C++', content:  'Разработка настольных Windows-приложений на языке C++' },
  ]
  return (
    <div className="App">
      {/* <header className="App-header">
       
      </header> */}
      <Hello />
      <Form />
      <Range />
      <Posts posts={posts} />
    </div>
  );
}

export default App;
