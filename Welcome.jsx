import React from 'react'

function Welcome({title,author,year,ISBN}) {

  return (
    <>
    <div>Welcome</div>
    <h3>The Title of the book: {title}</h3>
    <h3>The Author of the book: {author}</h3>
      <h3>The year : {year}</h3>
        <h3>ISBN: {ISBN}</h3>

    </>
  )
}

export default Welcome

/*
function Welcome({b}) {

  return (
    <>
    <div>Welcome</div>
    <h3>The Title of the book: {b.title}</h3>
    <h3>The Author of the book: {b.author}</h3>
      <h3>The year : {b.year}</h3>
        <h3>ISBN: {b.ISBN}</h3>

    </>
  )
}

export default Welcome

*/



/*
function Welcome({t,a}) {

  return (
    <>
    <div>Welcome</div>
    <h3>The Title of the book: {t}</h3>
    <h3>The Author of the book: {a}</h3>
    </>
  )
}

export default Welcome

*/
/*
function Welcome(props) {
    //destructuring
    const {t,a} =props
  return (
    <>
    <div>Welcome</div>
    <h3>The Title of the book: {t}</h3>
    <h3>The Author of the book: {a}</h3>
    </>
  )
}

export default Welcome

*/

/*
function Welcome(props) {
  return (
    <>
    <div>Welcome</div>
    <h3>The Title of the book: {props.t}</h3>
    <h3>The Author of the book: {props.a}</h3>
    </>
  )
}

export default Welcome
*/