import type { Context } from "hono";
import { ClassModel } from "../models/class.model";

export default class ClassController {
  async getListData(c: Context) {
    const result = await ClassModel.fetchAll();

    const classess = result.map((item: any) => ({
      id: item.get("id"),
      name: item.get("name"),
    }));

    return c.json({
      status: true,
      message: "Data Berhasil ditampilkan",
      data: classess,
    });
  }

  async getDetailData(c: Context) {
    const id = c.req.param("id");

    const classData = await ClassModel.where({ id }).fetch({
      require: false,
      withRelated: ["users"],
    });

    if (!classData) {
      return c.json({ status: false, message: "Kelas tidak ditemukan" }, 404);
    }

    const users = classData.related("users").map((user: any) => ({
    id: user.get("id"),
    name: user.get("name"),
    gender: user.get("gender")
     === 1 ? 'Laki-laki' : 
     user.get("gender") 
     === 2 ? 'Perempuan' : 
     'Tidak Diketahui',
    // if (user.get("gender") === 1) {
    //     gender: 'Laki-laki'
    // } else if (user.get("gender") === 2) {
    //     gender: 'Perempuan'
    // } else {
    //     gender: 'Tidak Diketahui'
    // },
    address: user.get("address"),
    }));

    return c.json({
      status: true,
      message: "Detail Data Berhasil ditampilkan",
      data: {
        id: classData.get("id"),
        name: classData.get("name"),
        users,
      },
    });
  }
}