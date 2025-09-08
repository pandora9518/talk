//用户登录和注册的通用表单验证
class FieldValidator {
  /**
   *
   * @param {表单项的id} txtId
   * @param {验证函数} validatorFunc 传入的参数为文本框的值，返回值是错误消息，如果返回值为空表示表单验证正确
   */
  constructor(txtId, validatorFunc) {
    this.input = $("#" + txtId);
    this.p = this.input.nextElementSibling;
    this.validatorFunc = validatorFunc;
    this.input.onblur = () => {
      this.validate();
    };
  }
  async validate() {
    const err = await this.validatorFunc(this.input.value);
    if (err) {
      // 有错误
      this.p.innerText = err;
      return false;
    } else {
      this.p.innerText = "";
      return true;
    }
  }
  static async validate(...validator) {
    const proms = validator.map(r=>r.validate());
    const resp = await Promise.all(proms);
    return resp.every(r=>r);
  }
    
}
