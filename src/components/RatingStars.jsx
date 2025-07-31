
export default function RatingStars({ rating }) {
  const maxStars = 5;
  const filledStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;

  const stars = [];

  for (let i = 0; i < filledStars; i++) {
    stars.push('★');
  }

  if (hasHalfStar) {
    stars.push('☆');
  }

  while (stars.length < maxStars) {
    stars.push('☆');
  }

  return (
    <span style={{ color: '#FFD700', fontSize: '25px' }}>
      {stars.join('')} <span style={{ color: '#555', fontSize: '14px' }}>({rating})</span>
    </span>
  );
}



