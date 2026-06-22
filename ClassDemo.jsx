import React, { Component } from "react";


class ClassDemo extends Component {
  constructor(props) {
    super(props);

    this.state = {
      count: 0,
    };
  }

  increment = () => {
    this.setState({
      count: this.state.count + 1,
    });
  };

  render() {
    return (
      <>
        <div>ClassDemo</div>
        <h2>Count : {this.state.count}</h2>
        <button onClick={this.increment}>Increment</button>
      </>
    );
  }
}

export default ClassDemo;

/*
 class ClassDemo extends Component {
  render() {
    return (
      <div>ClassDemo</div>
    )
  }
}


export default ClassDemo*/
