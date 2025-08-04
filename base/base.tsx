class BaseClient {
    protected _client: any;
    constructor() {
        this._client = null;
    }

    response = async (status:number, data:any) => {
        const response = {
            status: status,
            data: data,
            message: status === 200 ? 'Success' : 'Error'
        };
        return response;
    }
}

export default BaseClient;