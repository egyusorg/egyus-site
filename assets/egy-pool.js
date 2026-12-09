/* Shared photo pool for every picture slider on egyus.org.
   Reads the gallery list (gallery-data.js), so adding a photo there adds it to all sliders.
   Each page load shuffles the whole pool into a new order; a photo never shows twice in a row,
   is never shown in two sliders at the same moment, and every photo is used once before any repeats. */
(function(){
  var G=window.EGY_GALLERY||[],ALL=[],CAP={};
  G.forEach(function(r){var s=r[0].indexOf('http')===0?r[0]:'assets/'+r[0];ALL.push(s);CAP[s]=r[2]||''});
  var on={};
  function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
  function busy(s,id){for(var k in on)if(k!==id&&on[k]===s)return true;return false}
  window.EGYPool={
    all:ALL,
    shuffle:shuffle,
    alt:function(s){return CAP[s]||'Egyptians United in USA community photo'},
    picker:function(id){
      var q=[],last=null;
      return{next:function(){
        if(!ALL.length)return last;
        if(!q.length){q=shuffle(ALL);if(q.length>1&&q[0]===last){var t=q[0];q[0]=q[q.length-1];q[q.length-1]=t}}
        var s=null,n=q.length;
        while(n--){var c=q.shift();if(c!==last&&!busy(c,id)){s=c;break}q.push(c)}
        if(s===null)s=q.length?q.shift():ALL[0];
        last=s;on[id]=s;return s}}
    }
  };
})();
