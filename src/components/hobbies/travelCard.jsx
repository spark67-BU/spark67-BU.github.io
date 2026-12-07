export function TravelCard({eventName, location, description, eventLogo}) {
    return (
      <article className="travelcard">
        <img className="travelConLogo" loading="lazy" src={eventLogo} alt={`Logo of ${eventName}`}/>
        <h3>{eventName}</h3>
        <h4>{location}</h4>
        <p>
          {description}
        </p>
      </article>
    )
}