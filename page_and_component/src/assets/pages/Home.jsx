import StudentDetails from "../../components/StudentDetails";

const Home = () => {

    const Course = {

        Cname: "Java Full Stack Development" , 
        Cduration: "200 hrs Total 2 Hours daily",
    };
    return (
        <>
            <div>This is Home Page</div>
            <StudentDetails Name="ABCD" Age="24"/>
            <StudentDetails Name="ABCD" Age="24"/>
            <StudentDetails Name="ABCD" Age="24"/>

            <CourseCard Course = {RSTCourse}/>
        </>
    );
};

export default Home;

