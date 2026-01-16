import React, { Component } from "react";

class App extends Component {
  constructor(props) {
    super(props);

    // Initialisation du state
    this.state = {
      Personne: {
        fullName: "Arya Stark",
        bio: "No One",
        imgSrc: "https://i.imgur.com/7yUvePI.png",
        profession: "Assassin"
      },
      show: false, // booléen pour afficher / cacher
      time: 0 // temps écoulé
    };
  }

  // Cycle de vie : exécuté après le premier rendu
  componentDidMount() {
    // setInterval pour calculer le temps écoulé
    this.interval = setInterval(() => {
      this.setState({ time: this.state.time + 1 });
    }, 1000);
  }

  // Nettoyage de l’intervalle
  componentWillUnmount() {
    clearInterval(this.interval);
  }

  // Méthode pour basculer show
  toggleShow = () => {
    this.setState({ show: !this.state.show });
  };

  render() {
    return (
      <div style={{ textAlign: "center", marginTop: "40px" }}>
        {/* Bouton toggle */}
        <button onClick={this.toggleShow}>
          {this.state.show ? "Cacher Profil" : "Afficher Profil"}
        </button>

        {/* Affichage conditionnel */}
        {this.state.show && (
          <div>
            <h2>{this.state.Personne.fullName}</h2>
            <img
              src={this.state.Personne.imgSrc}
              alt="profile"
              width="200"
            />
            <p>{this.state.Personne.bio}</p>
            <h4>{this.state.Personne.profession}</h4>
          </div>
        )}

        {/* Temps écoulé */}
        <p>
          Temps écoulé depuis le montage : {this.state.time} secondes
        </p>
      </div>
    );
  }
}

export default App;
