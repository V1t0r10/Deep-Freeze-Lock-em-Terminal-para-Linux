$('#infoFullScreen').mofo({
  autoOpen:true,
  title:'Informações sobre o Deep Lock',
  fullScreen:true,
  noTitleDisplay:true,
  keyDown:{
    F1:{
      key:112,
      call:function(){
        alert('voce pressionou f1')
      }
    }
  },
//  buttons:{
//    fechar:function(){
//      $('#infoFullScreen').mofo('close')
//    }
//  }
})

