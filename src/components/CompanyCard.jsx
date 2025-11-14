
const CompanyCard = ({ company }) => {
    const { companyName, jobs } = company;
    return (
        <div>
            <h2>{companyName}</h2>
            <ul>
                { jobs.map((job)=><li>{job}</li>) }
            </ul>
        </div>
    )
}

export default CompanyCard