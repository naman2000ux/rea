import React from 'react';

import About from './About'
import Contact from './Contact'
import Home from './Home'
import Error from './Error'
import Menu from './Menu'
import { Route, Switch } from 'react-router-dom';
const App = () => {

return (
<div  className="tc"> 

  <Menu/>
  <Switch>
    <Route path="/" component={Home} exact/>
    <Route path="/about" component={About}/>
    <Route path="/contact" component={Contact}/>
    <Route component={Error}/>
  </Switch>
</div>
);
};
export default App;