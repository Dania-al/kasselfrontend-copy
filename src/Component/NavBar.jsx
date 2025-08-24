import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import logo from "../assets/logo-no-background.webp";
import "../Css/navbar.css";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import lang from "../assets/lang.png";
import { useSelector } from "react-redux";
function NavScrollExample() {
  const user = useSelector((state) => state.auth.user);
  const { i18n } = useTranslation();
  const lang = i18n.language;
  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };
  return (
    <div className="">
      <Navbar expand="lg">
        <Container fluid className="px-5">
          <Navbar.Brand to="/" className="d-flex ">
            <img
              alt=""
              src={logo}
              width="80"
              height="70"
              className="d-inline-block align-bottom"
            />
            {/* EI Academy */}
          </Navbar.Brand>{" "}
          <Navbar.Toggle aria-controls="navbarScroll" />
          <Navbar.Collapse id="navbarScroll">
            <Nav
              className="me-auto my-2 my-lg-0"
              style={{ maxHeight: "100px" }}
              navbarScroll
            ></Nav>
            <div className="cont_nav_btn">
              <Link to={user ? "/profile" : "/login"}>
                <Button variant="outline-light" className="btn_nav_white">
                  {lang === "ar" ? (
                    user ? (
                      <img
                        src="https://res.cloudinary.com/dqimsdiht/image/upload/v1754206391/KasselAcademy/dkwqdsggzn7i8q9sgfza.png"
                        alt="حسابي"
                        style={{
                          width: "30px",
                          height: "30px",
                          borderRadius: "50%",
                        }}
                      />
                    ) : (
                      "تسجيل دخول"
                    )
                  ) : user ? (
                    <img
                      src="https://res.cloudinary.com/dqimsdiht/image/upload/v1754206391/KasselAcademy/dkwqdsggzn7i8q9sgfza.png"
                      alt="Profile"
                      style={{ width: "30px", height: "30px" }}
                    />
                  ) : (
                    "Log in"
                  )}
                </Button>
              </Link>

              <Link to={"/sign-up"}>
                <Button className="btn_nav_blue">
                  {lang === "ar" ? "انضم الان" : "Join Now"}
                </Button>
              </Link>

              <select
                name="lang"
                id="lang"
                value={lang}
                className="rounded px-1 ms-1"
                onChange={(e) => changeLanguage(e.target.value)}
              >
                <option value="en">en</option>
                <option value="ar">ar</option>
              </select>
            </div>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <hr className="hr_color" />
    </div>
  );
}

export default NavScrollExample;
