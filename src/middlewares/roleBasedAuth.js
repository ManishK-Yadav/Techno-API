const roleBasedAuth = (role) => (req, res, next) => {
  console.log(req.user.roles);
  if (req.user.roles.includes(role)) return next(); // here req.user comes from auth middleware  .

  res.status(403).send("Access Denied.");
};

export default roleBasedAuth;

// here use function one after another because one more(extra) paramater is added (role,req,res,next)
