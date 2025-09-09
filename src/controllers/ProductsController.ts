import { Request, Response } from "express";
import { AppError } from "../utils/AppError";
import { z } from "zod";

class ProductsController {
  index(req: Request, res: Response) {
    const { page, limit } = req.query;
    res.send(`Página ${page} de ${limit}`);
  }

  create(req: Request, res: Response) {
    const bodySchema = z.object({
      name: z
        .string({ required_error: "Name is required!" })
        .trim()
        .min(5, { message: "Name must be 5 or more characters." }),
      price: z
        .number({ required_error: "Price is required!" })
        .positive({ message: "Number must be positive." }),
    });

    const { name, price } = bodySchema.parse(req.body);

    /*
    if (!name) {
      throw new AppError("Nome  do produto é obrigatório");
    }
    if (name.lenght < 5) {
      throw new AppError(
        "Nome  do produto precisa ter pelo menos 5 caractéres"
      );
    }

    if (!price) {
      throw new AppError("Preço do produto é obrigatórios");
    }

    if (price < 0) throw new AppError("Preço não pode ser menor que zero");
    */

    //throw new Error("Erro inesperado");
    //throw new AppError("Erro ao tentar criar um produto");

    res.status(201).json({ name, price, user_id: req.user_id });
  }
}

export { ProductsController };
