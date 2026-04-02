import { Controller, All, Res } from '@nestjs/common';
import type { Response } from 'express';

@Controller()
export class AppController {
  @All('*')
  render404(@Res() res: Response) {
    res.status(404).render('404');
  }
}
