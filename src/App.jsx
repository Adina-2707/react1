import { useState } from 'react';

// ====== Hello React ======
function HelloReact() {
  const year = new Date().getFullYear();
  return (
    <div>
      <h1>Introduction to React</h1>
      <p>React — это библиотека для создания пользовательских интерфейсов.</p>
      <footer>© {year}</footer>
    </div>
  );
}

// ====== Компоненты для страницы "Об этом курсе" ======
function Title({ text }) {
  return <h1>{text}</h1>;
}

function Subtitle({ text }) {
  return <h2>{text}</h2>;
}

function Paragraph({ text }) {
  return <p>{text}</p>;
}

function HighlightBox({ text }) {
  return <div style={{ border: "1px solid blue", padding: "10px", margin: "5px 0" }}>{text}</div>;
}

// ====== Интерактивные компоненты ======
function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setCount(count - 1)}>-</button>
    </div>
  );
}

function CourseInfo({ title, details }) {
  const [show, setShow] = useState(false);
  return (
    <div>
      <h2>{title}</h2>
      <button onClick={() => setShow(!show)}>Показать детали / Скрыть детали</button>
      {show && <p>{details}</p>}
    </div>
  );
}

function LivePreview() {
  const [text, setText] = useState('');
  return (
    <div>
      <input type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder="Введите текст..." />
      <p>Вы ввели: {text}</p>
    </div>
  );
}

// ====== Мини-проект: Список студентов ======
const students = [
  { name: "Aida", group: "A1", isActive: true },
  { name: "Nurlan", group: "B2", isActive: false },
  { name: "Dastan", group: "C3", isActive: true }
];

function StudentCard({ student }) {
  return (
    <div style={{ 
      border: student.isActive ? "2px solid green" : "2px solid gray", 
      padding: "5px", 
      margin: "5px 0" 
    }}>
      <h3>{student.name}</h3>
      <p>Группа: {student.group}</p>
      <p>Активен: {student.isActive ? "Да" : "Нет"}</p>
    </div>
  );
}

function StudentList({ students }) {
  return (
    <div>
      {students.map((s, index) => <StudentCard key={index} student={s} />)}
    </div>
  );
}

// ====== Главный компонент App ======
function App() {
  const [filterActive, setFilterActive] = useState(false);
  const filteredStudents = filterActive ? students.filter(s => s.isActive) : students;

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      {/* Hello React */}
      <HelloReact />

      <hr />

      {/* Страница "Об этом курсе" */}
      <Title text="Об этом курсе" />
      <Subtitle text="Краткое описание" />
      <Paragraph text="React позволяет создавать компоненты для UI, управлять состоянием и строить интерактивные интерфейсы." />
      <HighlightBox text="Важно: практикуйтесь каждый день!" />

      <hr />

      {/* Интерактивные компоненты */}
      <Counter />
      <CourseInfo title="React Course" details="Подробное описание курса: JSX, компоненты, props, состояние, события." />
      <LivePreview />

      <hr />

      {/* Мини-проект: Список студентов */}
      <h2>Список студентов</h2>
      <button onClick={() => setFilterActive(false)}>Все</button>
      <button onClick={() => setFilterActive(true)}>Активные только</button>
      <StudentList students={filteredStudents} />
    </div>
  );
}

export default App;

