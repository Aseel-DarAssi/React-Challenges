// App.jsx
import './App.css';
import Hello from './components/1-Hello';
import UserCard from './components/2-UserCard';
import CounterButton from './components/3-CounterButton';
import CounterWithReset from './components/4-CounterWithReset';
import ToggleButton from './components/5-ToggleButton';
import ShowHideText from './components/6-ShowHideText';
import ProductList from './components/7-ProductList';
import AvailableItems from './components/8-AvailableItems';
import SearchableList from './components/9-SearchableList';
import AddToList from './components/10-AddToList';
import DeleteItem from './components/11-DeleteItem';
import InlineEdit from './components/12-InlineEdit';
import TodoList from './components/13-TodoList';
import CharacterCounter from './components/14-CharacterCounter';
import SimpleForm from './components/15-SimpleForm';
import FormValidation from './components/16-FormValidation';
import LevelSelector from './components/17-LevelSelector';
import TabsComponent from './components/18-TabsComponent';
import ModalComponent from './components/19-ModalComponent';
import CountdownTimer from './components/20-CountdownTimer';
import FetchPosts from './components/21-FetchPosts';
import Pagination from './components/22-Pagination';
import SortingList from './components/23-SortingList';
import OptimizedSearch from './components/24-OptimizedSearch';
import ThemeSwitcher from './components/25-ThemeSwitcher';

function App() {
  return (
    <div className="App">
      <h1>ReactJS Challenges - All 25 Components</h1>
      
      <div className="challenges-grid">
        <div className="challenge-card">
          <h2>1. Hello Component</h2>
          <Hello />
        </div>
        
        <div className="challenge-card">
          <h2>2. User Card</h2>
          <UserCard name="John Doe" title="React Developer" />
        </div>
        
        <div className="challenge-card">
          <h2>3. Counter Button</h2>
          <CounterButton />
        </div>
        
        <div className="challenge-card">
          <h2>4. Counter with Reset</h2>
          <CounterWithReset />
        </div>
        
        <div className="challenge-card">
          <h2>5. Toggle Button</h2>
          <ToggleButton />
        </div>
        
        <div className="challenge-card">
          <h2>6. Show/Hide Text</h2>
          <ShowHideText />
        </div>
        
        <div className="challenge-card">
          <h2>7. Product List</h2>
          <ProductList />
        </div>
        
        <div className="challenge-card">
          <h2>8. Available Items</h2>
          <AvailableItems />
        </div>
        
        <div className="challenge-card">
          <h2>9. Searchable List</h2>
          <SearchableList />
        </div>
        
        <div className="challenge-card">
          <h2>10. Add to List</h2>
          <AddToList />
        </div>
        
        <div className="challenge-card">
          <h2>11. Delete Item</h2>
          <DeleteItem />
        </div>
        
        <div className="challenge-card">
          <h2>12. Inline Edit</h2>
          <InlineEdit />
        </div>
        
        <div className="challenge-card">
          <h2>13. Todo List</h2>
          <TodoList />
        </div>
        
        <div className="challenge-card">
          <h2>14. Character Counter</h2>
          <CharacterCounter />
        </div>
        
        <div className="challenge-card">
          <h2>15. Simple Form</h2>
          <SimpleForm />
        </div>
        
        <div className="challenge-card">
          <h2>16. Form Validation</h2>
          <FormValidation />
        </div>
        
        <div className="challenge-card">
          <h2>17. Level Selector</h2>
          <LevelSelector />
        </div>
        
        <div className="challenge-card">
          <h2>18. Tabs Component</h2>
          <TabsComponent />
        </div>
        
        <div className="challenge-card">
          <h2>19. Modal Component</h2>
          <ModalComponent />
        </div>
        
        <div className="challenge-card">
          <h2>20. Countdown Timer</h2>
          <CountdownTimer />
        </div>
        
        <div className="challenge-card">
          <h2>21. Fetch Posts</h2>
          <FetchPosts />
        </div>
        
        <div className="challenge-card">
          <h2>22. Pagination</h2>
          <Pagination />
        </div>
        
        <div className="challenge-card">
          <h2>23. Sorting List</h2>
          <SortingList />
        </div>
        
        <div className="challenge-card">
          <h2>24. Optimized Search</h2>
          <OptimizedSearch />
        </div>
        
        <div className="challenge-card">
          <h2>25. Theme Switcher</h2>
          <ThemeSwitcher />
        </div>
      </div>
    </div>
  );
}

export default App;