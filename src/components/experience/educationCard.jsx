export function EducationCard({iconUrl, type, institutionName, degreeType, status}) {
    return (
              <article className={`educationArticle ${status}`}>
                <h3>{type}</h3>
                <img
                  className="seal"
                  alt={`Seal of ${institutionName}`}
                  src={iconUrl}
                />
                <h4>{institutionName}</h4>
                <h5>{degreeType}</h5>
                <h5 className={status}>{status}</h5>
              </article>
    )
}