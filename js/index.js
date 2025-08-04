const eTime = document.getElementById('time')

s = () => {
    let d = new Date()
let soat = d.getHours()
let minut = d.getMinutes()

soat = Number(soat)
minut = Number(minut)
if(minut > 10) minut = '0' + minut 

eTime.textContent = soat + ':' + minut

}
setInterval(s, 100)