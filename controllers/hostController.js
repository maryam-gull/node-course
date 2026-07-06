const Home = require("../models/home");

exports.getAddHome = (req, res, next) => {
  res.render("host/edit-home", {
    pageTitle: "Edit Home",
    currentPage: "host-homes",
    editing: false,
  });
};
exports.getEditHome = (req, res, next) => {
  const homeId = req.params.homeId;
  const editing = req.query.editing === "true";
 
  Home.findById(homeId).then(([homes]) => {
    const home = homes[0];
    if (!home) {
      console.log("Home not found for editing.");
      return res.redirect("/host/host-home-list");
    }
    res.render("host/edit-home", {
      editing: editing,
      pageTitle: "Edit Home",
      currentPage: "host-homes",
      editing: editing,
      home: home,
    });
  });
};
exports.getHostHomes = (req, res, next) => {
  Home.fetchAll().then(([registeredHomes]) => {
    res.render("host/host-home-list", {
      registeredHomes: registeredHomes,
      pageTitle: "Host Homes List",
      currentPage: "host-homes",
    });
  });

};

exports.postAddHome = (req, res, next) => {
  const { houseName, price, location, rating, imageUrl, description } = req.body;
  const home = new Home(houseName, price, location, rating, imageUrl, description);
  home.save();

  res.redirect("/host/host-home-list");

};
// exports.postEditHome = (req, res, next) => {
//   const { id, houseName, price, location, rating, imageUrl } = req.body;
//   const home = new Home(houseName, price, location, rating, imageUrl);
//   home.id = id;
//   home.save();


// };
  exports.postEditHome = (req, res, next) => {
  const { id, houseName, price, location, rating, imageUrl , description} = req.body;

  const home = new Home(houseName, price, location, rating, imageUrl, description, id);
  home.id = id;

  home.save();

  res.redirect("/host/host-home-list");
};

exports.postDeleteHome = (req, res, next) => {
  const homeId = req.params.homeId;
  console.log("Deleting home with ID:", homeId);
  Home.deleteById(homeId,).then( () => {
      res.redirect("/host/host-home-list");

  }).catch((error) => {
    console.log("Error while deleting home:", error);
    res.redirect("/host/host-home-list");
  });



};