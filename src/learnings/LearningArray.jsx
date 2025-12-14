import Card from './ClassTest'
import img from '../assets/Dess_img.jpg'
import re from '../assets/react.svg'

function LearningArray() {
  const cardList = [
    { title: 'Nahul1', image: img },
    { title: 'Nahul2', image: re },
    { title: 'Nahul3', image: img },
    { title: 'Nahul4', image: img },
    { title: 'Nahul5', image: img }
  ]

  return (
    <>
      {cardList.map((card, index) => (
        <Card
          key={index}
          title={card.title}
          image={card.image}
        />
      ))}
    </>
  )
}

export default LearningArray
