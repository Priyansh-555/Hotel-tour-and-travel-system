import Header from "@/Components/Header.jsx";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faThumbsUp, faStar, faMoneyBill, faGlobe } from "@fortawesome/free-solid-svg-icons";

import paris from "image/paris.jpg";
import newYork from "image/new-york.avif";
import mountain from "image/mountain.jpeg";
import bali from "image/bali.jpeg";

import "css/homepage.css";

export default function HomePage() {
    return (
        <>
            <Header />
            <div className="container-fluid">
                <div classname="container">
                    <div className="Popular-destination m-5">
                        <span>Popular Destinations</span>
                        <div className="card-group">
                            <div className="card gap-4">
                                <img className="card-img-top" src={paris} alt="Card image cap" />
                                <div className="card-body">
                                    <h5 className="card-title">PARIS</h5>
                                </div>
                            </div>
                            <div className="card gap-4">
                                <img className="card-img-top" src={newYork} alt="Card image cap" />
                                <div className="card-body">
                                    <h5 className="card-title">NEW YORK</h5>
                                </div>
                            </div>
                            <div className="card gap-4">
                                <img className="card-img-top" src={mountain} alt="Card image cap" />
                                <div className="card-body">
                                    <h5 className="card-title">MOUNTAIN</h5>
                                </div>
                            </div>
                            <div className="card gap-4">
                                <img className="card-img-top" src={bali} alt="Card image cap" />
                                <div className="card-body">
                                    <h5 className="card-title">BALI</h5>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="choose container">
                        <span>Why Choose Us:</span>
                        <div className="d-flex gap-4 mt-3 justify-content-center">

                            <div className="i-card card-custom p-3 shadow-sm">
                                <FontAwesomeIcon icon={faThumbsUp} className="card-icon text-primary" />
                                <div className="card-body">
                                    <h5 className="card-title">Best Price</h5>
                                    <p className="card-text">Unbeatable Prices, Unforgettable Experiences</p>
                                </div>
                            </div>

                            <div className="i-card card-custom p-3 shadow-sm">
                                <FontAwesomeIcon icon={faStar} className="card-icon text-warning" />
                                <div className="card-body">
                                    <h5 className="card-title">Top Rated</h5>
                                    <p className="card-text">Customer satisfaction is our priority</p>
                                </div>
                            </div>

                            <div className="i-card card-custom p-3 shadow-sm">
                                <FontAwesomeIcon icon={faMoneyBill} className="card-icon text-success" />
                                <div className="card-body">
                                    <h5 className="card-title">Affordable</h5>
                                    <p className="card-text">Travel smart, spend less</p>
                                </div>
                            </div>

                            <div className="i-card card-custom p-3 shadow-sm">
                                <FontAwesomeIcon icon={faGlobe} className="card-icon text-info" />
                                <div className="card-body">
                                    <h5 className="card-title">Global Destinations</h5>
                                    <p className="card-text">Explore the world with us</p>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
