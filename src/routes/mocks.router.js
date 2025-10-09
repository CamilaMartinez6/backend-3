import { Router } from "express";
import { generateMockingUsers, generateMockingPets } from "../mocks/mocking.js";
import bcrypt from "bcrypt";
import User from "../dao/models/user.model.js";
import Pet from "../dao/models/pet.model.js";

const router = Router();

router.get("/mockingpets", (req, res) => {
  try {
    const pets = generateMockingPets(100);
    res.json({ status: "success", payload: pets });
  } catch (error) {
    res.status(500).json({ status: "error", error: error.message });
  }
});

router.get("/mockingusers", async (req, res) => {
  try {
    const users = await generateMockingUsers(50);
    res.json({ status: "success", payload: users });
  } catch (error) {
    res.status(500).json({ status: "error", error: error.message });
  }
});

router.post("/generateData", async (req, res) => {
  try {
    const { users = 0, pets = 0 } = req.body;

    const mockUsers = await generateMockingUsers(users);
    const mockPets = generateMockingPets(pets);

    const insertedUsers = await User.insertMany(mockUsers);
    const insertedPets = await Pet.insertMany(mockPets);

    res.json({
      status: "success",
      message: "se generaron los datos correctamente",
      insertedUsers: insertedUsers.length,
      insertedPets: insertedPets.length
    });
  } catch (error) {
    res.status(500).json({ status: "error", error: error.message });
  }
});

export default router;
