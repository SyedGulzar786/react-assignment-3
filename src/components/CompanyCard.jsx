
const CompanyCard = ({ company:{companyName, jobs} }) => {
    // const { companyName, jobs } = company;
    return (
        <div>
            <h2>{companyName}</h2>
            <ul>
                { jobs.map((job, key)=><li key={key}>{job}</li>) }
                {console.log(jobs)}
            </ul>
        </div>
    )
}

export default CompanyCard