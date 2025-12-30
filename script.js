function showSpecs(id){
  // اخفاء كل المواصفات
  for(let i=1; i<=4; i++){
    document.getElementById('specs'+i).style.display='none';
  }
  // اظهار المواصفات للصورة المحددة
  document.getElementById('specs'+id).style.display='block';
}
