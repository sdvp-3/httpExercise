/**
 Challenge:

 With the 5 blog post objects, display the `title` and `body`
properties of the first 5 posts on the browser page.
 
 Hints: 
 * Create a `div` in the HTML file to store these items
 * Loop over the items creating a string of HTML elements you 
   can then put into the div with `innerHTML`
 */
const html =document.getElementById('got-posts')
fetch("https://apis.scrimba.com/jsonplaceholder/posts")
    .then(res => res.json())
    .then(data => {

        const postsArr = data.slice(0, 5)
      return postsArr.forEach(item => {
      
        html.innerHTML +=` <div class="info-container" >
          <h3 class="title-text">${item.title}</h3>
          <p class="body-text">${item.body}</p>
          </div>`
      })
     
    })

    const formElement = document.getElementById('form-section')

formElement.addEventListener('submit', function(e){
    e.preventDefault()
    
  const formData = new FormData(formElement)
  const title = formData.get('inputTitle')
  const posts = formData.get('posts')
 html.insertAdjacentHTML('afterbegin', `
  <h3 class="title-text">${title}</h3>
  <p class="body-text">${posts}</p>
`);
formElement.reset()
})


    /*  <div class="info-container" data-id="${id}">
          <p>${title}</p>
          <div>${body}</div>
          </div> */