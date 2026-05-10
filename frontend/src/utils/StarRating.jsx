const StarRating = ({ vote}) => {
    return (
        <p className="text-zinc-400 text-sm mt-2">
            ⭐ {vote?.toFixed(1)}
        </p>
    )
}

export default StarRating