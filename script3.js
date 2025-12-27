const btn=document.getElementById('load')
const h2=document.getElementById('title')
const p=document.getElementById('body')
const input=document.getElementById('input')


btn.addEventListener('click',()=>{
    const id=input.value
    if(!id){
        title.innerText='Введите id'
        return
    }




    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)

        .then(response => {
            return response.json()
        })
        .then(data => {

            title.innerText=data.title
            body.innerText=data.body
        })
        .catch(error => {
            title.innerText='false'
            body.innerText='destroyed'
        })
})