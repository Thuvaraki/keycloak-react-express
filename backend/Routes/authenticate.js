import jwtmod from "jsonwebtoken";

const authenticate = async (req, res, next) => {
  const bearerHeader = req.headers["authorization"];
  const token = bearerHeader.split(" ")[1];
  if (token === null) return res.sendStatus(401);
  const public_key = `-----BEGIN PUBLIC KEY-----\n${process.env.PUBLICKEY}\n-----END PUBLIC KEY-----`; // should be asymmetric for RS256

  // Checks:
  // Token signature is valid (signed by the private key corresponding to this public key).
  // Token has not expired.
  // Algorithm matches RS256.
  const decodedKey = jwtmod.verify(token, public_key, {
    algorithms: ["RS256"],
  });

  const { email } = decodedKey;
  req.user = email;
  next();
};

export default authenticate;
