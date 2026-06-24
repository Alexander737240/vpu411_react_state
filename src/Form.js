import React from "react";

class Form extends React.Component
{
    state =
    {
         firstName: " ",
         lastName:" ",
         email:" ",
    }   
    update = (event) => 
    {
        this.setState({[event.target.name] : event.target.value });
    }
    render()
    {
        
        return(
            <div>
                <hr />
                <h2>Form</h2>
                <form>
                    <input value={this.state.firstName} name="firstName" onChange={this.update} />
                    <input value={this.state.lastName} name="lastName" onChange={this.update} />
                    <input value={this.state.email} name="email" onChange={this.update} />
                </form>
                <hr />
                <p>{this.state.firstName} {this.state.lastName} {this.state.email}</p>
            </div>
        )
    }
}
export default Form;