import { useState } from "react"
import Modal from "react-modal"
import { IoChevronBack, IoChevronForward, IoClose } from "react-icons/io5"

Modal.setAppElement('#root')

export default function CarouselModal({isOpen, onClose, images=[]}) {
  const [i, setI] = useState(0)
  const next = ()=> setI(v => (v+1)%images.length)
  const prev = ()=> setI(v => (v-1+images.length)%images.length)

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      style={{
        overlay:{backgroundColor:"rgba(0,0,0,.75)", zIndex:100},
        content:{
          inset:"4% 8%", border:"1px solid #203556", background:"#0c1624", borderRadius:"16px",
          padding:0, overflow:"hidden"
        }
      }}
      contentLabel="Captures du projet"
    >
      <div style={{display:"grid", gridTemplateRows:"56px 1fr"}}>
        <div style={{display:"flex", alignItems:"center", justifyContent:"space-between", padding:"0 16px", borderBottom:"1px solid #1c2f4f"}}>
          <strong>Captures du projet</strong>
          <button onClick={onClose} className="btn btn-outline" style={{padding:"6px 10px"}}><IoClose/></button>
        </div>
        <div style={{position:"relative", height:"100%", background:"#0a1424"}}>
          {images.length>0 &&
            <img src={images[i]} alt="" style={{width:"100%", height:"100%", objectFit:"cover"}} />
          }
          {images.length>1 && (
            <>
              <button onClick={prev} className="btn btn-outline" style={{position:"absolute", left:14, top:"50%", transform:"translateY(-50%)"}}><IoChevronBack size={22}/></button>
              <button onClick={next} className="btn btn-outline" style={{position:"absolute", right:14, top:"50%", transform:"translateY(-50%)"}}><IoChevronForward size={22}/></button>
            </>
          )}
        </div>
      </div>
    </Modal>
  )
}
