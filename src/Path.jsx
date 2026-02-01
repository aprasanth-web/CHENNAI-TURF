export default function Path() {
    const a="C:\Users\prasa\OneDrive\Desktop\React\first_app\public\index.html"
    const b=a.replace("/","//")
    
    console.log(a);
  return (
    <div>
      
      <h1>{a}</h1>
    </div>
  )
}