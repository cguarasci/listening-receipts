import { BrowserRouter as Router, Switch, Route } from 'react-router-dom';
import Home from './pages/Home/Home';
import Landing from './pages/Landing/Landing'

const App = () => {
  return (
    <Router>
      <Switch>
        <Route exact path="/" component={Landing} />
        <Route path="/?" component={Landing} />
        <Route path="/landing" component={Landing} />
        <Route path="/home" component={Home} />
      </Switch>
    </Router>
  );
};

export default App;