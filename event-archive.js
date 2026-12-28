{
 const filters=document.querySelectorAll('#event-filters select')
 const rows=Array.from(document.querySelectorAll('#events .event-entry'))
 function filterEvents(){
   let count=0
   for(const row of rows){
     row.hidden=Boolean((filters[0].selectedIndex && (filters[0].value==='Invited talks' ? row.dataset.invited!=='1' : row.dataset.category!==filters[0].value)) ||
                         (filters[1].selectedIndex && row.dataset.year!==filters[1].value))
     if(!row.hidden) count++
   }
   document.getElementById('empty').hidden=count>0
   document.getElementById('event-count').textContent=count+' of '+rows.length+' entries'
 }
 for(const f of filters) f.onchange=filterEvents
 filterEvents()
}
