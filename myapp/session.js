const session = require('express-session');

module.exports = {
  init: (app) => {
    app.use(session({
      secret: 'kkkkALLLDjsncjdnsjncdsnkzakznjqnzjxznqjnzopahziyhdvoavcha',
      resave: false,
      saveUninitialized: true,
      cookie: { maxAge: 60000 * 60 } // 1 heure
    }));
  }, 

  createSession: function(session, id, nom, prenom, email, statut,telephone, actif) {
    session.userId = id; // Fixed key to avoid conflict with session ID
    session.nom = nom;
    session.prenom = prenom;
    session.email = email;
    session.statut = statut;
    session.telephone = telephone;
    session.actif = actif;
    session.save(function (err) {
      if (err) console.log(err);
    }); 
    return session;
  }, 

  isConnected: function(session) {
    if (!session.userId || !session.nom || !session.prenom || !session.email || !session.statut || !session.actif || !session.telephone) {
      return false;
    }
    if (session.actif == 0) {
      return false;
    }
    
    return true;
  },
  
  deleteSession: function(session) {
    session.destroy((err) => {
      if (err) {
        console.log('Error destroying session:', err);
      }
    });
  }, 
};
