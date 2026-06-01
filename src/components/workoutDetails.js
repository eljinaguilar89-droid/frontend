const WorkoutDetails = ({ workout }) => {
    return (
        <div className="workout-details">
            <h4>{workout.title}</h4>
            <p><strong>Load:</strong> {workout.load} kg</p>
            <p><strong>Reps:</strong> {workout.reps}</p>
            <p><strong>Created At:</strong> {new Date(workout.createdAt).toLocaleDateString()}</p>
        </div>
    );
};

export default WorkoutDetails;