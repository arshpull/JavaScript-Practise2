const container=document.getElementById('container')
let task=[]

function fun()
{
    const newDiv=document.createElement('div')
    const image=document.createElement('img')
    image.src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqjH80N1zeMu185RzayeqFYujKagEsNa7uqg&s"
    image.alt="Picture"
    image.height="200"
    const title=document.createElement('h2')
    title.textContent="Counting: Do follow and comment"
    const button=document.createElement('button')
    button.textContent="Delete"
    button.onclick=function()
    {
         
    }
    newDiv.append(image,title,button);
    container.appendChild(newDiv);
}

