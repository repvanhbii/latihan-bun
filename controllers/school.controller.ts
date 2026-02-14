import type { Context } from "hono";
import { SchoolModel } from "../models/school.model";

export default class SchoolController {
  async getListData(c: Context) {
    const schools = await SchoolModel.fetchAll().map((item: any) => {
      return {
        id: item.get("id"),
        name: item.get("name"),
        address: item.get("address"),
      };
    });

    return c.json({
      status: true,
      message: "Data Berhasil ditampilkan",
      data: schools,
    });
  }

  async getDetailData(c: Context) {
    const id = c.req.param("id");
    const school = await SchoolModel.where({ id: id }).fetch({
      require: false,
      withRelated: ["users"],
    });

    const users = school.related("users").map((user: any) => ({
      id: user.get("id"),
      name: user.get("name"),
      gender:
        user.get("gender") === 1
          ? "Laki-laki"
          : user.get("gender") === 2
            ? "Perempuan"
            : "Tidak Diketahui",
      address: user.get("address"),
    }));
    return c.json({
      status: true,
      message: "Detail Data Berhasil ditampilkan",
      data: {
        id: school.get("id"),
        name: school.get("name"),
        address: school.get("address"),
        users: users
      },
    });
  }
}
